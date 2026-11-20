"use server";

import {
  escapeHtml,
  isRateLimited,
  sendEnquiryMail,
  sendMail,
  type MailAttachment,
} from "../components/enquiry-mail";
import { siteUrl } from "../content/site";
import {
  ATTACHMENTS,
  EMPTY_DETAILS,
  MAX_LENGTHS,
  PATHS,
  formatAnswer,
  hasAllowedExtension,
  isEmail,
  isRole,
  otherRole,
  sanitizeAnswers,
  validateDetails,
  type Details,
  type Role,
} from "./questions";

export type QuestionnaireResult =
  | { ok: true; inviteSent: boolean }
  | { ok: false; error: string };

export type InviteResult = { ok: true } | { ok: false; error: string };

const GENERIC_ERROR = "Something went wrong. Please try again.";
const RATE_LIMITED = "Too many submissions. Please wait a few minutes and try again.";

// Values arrive from the network, so coerce them before validating.
function normalizeDetails(input: unknown): Details {
  const raw = (input ?? {}) as Record<string, unknown>;
  const text = (key: keyof Details) =>
    typeof raw[key] === "string" ? (raw[key] as string).trim() : "";

  return Object.fromEntries(
    Object.keys(EMPTY_DETAILS).map((key) => [key, text(key as keyof Details)]),
  ) as Details;
}

function inviteLink(role: Role) {
  return `${siteUrl}/aitransformationqa?role=${role}`;
}

// The email inviting the other person to their part of the questionnaire.
function renderInviteMail(details: Details, inviter: Role) {
  const invitee = otherRole(inviter);
  const path = PATHS[invitee];
  const greeting = details.otherName ? `Hi ${details.otherName},` : "Hi,";
  const intro = `${details.fullName} from ${details.companyName} has started Sketchmonk’s Agentic Transformation questionnaire and asked you to answer the ${path.label.toLowerCase()} part — ${path.questionCount} questions, ${path.railMeta.split(" · ")[1]}.`;
  const link = inviteLink(invitee);

  return {
    to: details.otherEmail,
    replyTo: details.email,
    subject: `${details.companyName}: your part of the AI transformation questionnaire`,
    text: `${greeting}\n\n${intro}\n\nOpen your part: ${link}\n\n— Sketchmonk`,
    html: `
      <div style="font-family:sans-serif;font-size:15px;line-height:1.6;color:#20202c">
        <p>${escapeHtml(greeting)}</p>
        <p>${escapeHtml(intro)}</p>
        <p><a href="${link}" style="display:inline-block;background:#20202c;color:#fff;padding:12px 20px;text-decoration:none;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;font-size:13px">Open your part</a></p>
        <p style="color:#626268;font-size:13px">— Sketchmonk</p>
      </div>`,
  };
}

function sendInviteMail(details: Details, inviter: Role) {
  return sendMail(renderInviteMail(details, inviter));
}

function validateInviter(details: Details) {
  const errors = validateDetails(details);
  if (Object.keys(errors).length > 0) return "Check your details on step 01 and try again.";
  if (!details.otherEmail || !isEmail(details.otherEmail)) {
    return "Enter a full work email, e.g. name@company.com";
  }
  if (details.otherEmail.toLowerCase() === details.email.toLowerCase()) {
    return "Enter the other person’s email, not your own.";
  }
  if (details.otherName.length > MAX_LENGTHS.short) return "Keep their name under 160 characters";
  return null;
}

// "Send invite" on the final step, and "Send a reminder" once submitted.
export async function sendQuestionnaireInvite(input: {
  role: unknown;
  details: unknown;
}): Promise<InviteResult> {
  if (!isRole(input?.role)) return { ok: false, error: GENERIC_ERROR };
  const details = normalizeDetails(input.details);
  const invalid = validateInviter(details);
  if (invalid) return { ok: false, error: invalid };

  if (await isRateLimited()) return { ok: false, error: RATE_LIMITED };

  const error = await sendInviteMail(details, input.role);
  return error ? { ok: false, error } : { ok: true };
}

// The form posts FormData: a JSON "payload" plus any attached "files".
export async function submitQuestionnaire(formData: FormData): Promise<QuestionnaireResult> {
  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(String(formData.get("payload") ?? "{}"));
  } catch {
    return { ok: false, error: GENERIC_ERROR };
  }

  // Honeypot: the field is hidden from people, so only bots fill it in.
  // Pretend it worked so they don't retry.
  if (payload.website) return { ok: true, inviteSent: false };

  const role = payload.role;
  if (!isRole(role)) return { ok: false, error: GENERIC_ERROR };

  const details = normalizeDetails(payload.details);
  if (Object.keys(validateDetails(details)).length > 0) {
    return { ok: false, error: "Check your details on step 01 and try again." };
  }

  // Someone can answer the other part too ("Or answer the … part yourself")
  const bothParts = payload.bothParts === true;
  const roles: Role[] = bothParts ? [role, otherRole(role)] : [role];
  const answers = sanitizeAnswers(payload.answers, roles);

  const files = formData.getAll("files").filter((file): file is File => file instanceof File);
  const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
  if (
    files.length > ATTACHMENTS.maxFiles ||
    totalBytes > ATTACHMENTS.maxTotalBytes ||
    files.some((file) => !hasAllowedExtension(file.name))
  ) {
    return {
      ok: false,
      error: "Attach up to 10 PDF, Word, Excel, image or ZIP files, 10 MB in total.",
    };
  }

  if (await isRateLimited()) return { ok: false, error: RATE_LIMITED };

  const attachments: MailAttachment[] = await Promise.all(
    files.map(async (file) => ({
      filename: file.name.slice(0, 200),
      content: Buffer.from(await file.arrayBuffer()),
    })),
  );

  const partLabel = roles.map((r) => PATHS[r].label).join(" + ");
  const wantsInvite =
    !bothParts && payload.sendInvite === true && Boolean(details.otherEmail);
  const otherLabel = PATHS[otherRole(role)].label;

  const rows: [string, string][] = [
    ["Part(s) answered", partLabel],
    ["Company", details.companyName],
    ["Industry", details.industry || "-"],
    ["Name", details.fullName],
    ["Role / title", details.jobTitle || "-"],
    ["Email", details.email],
    ["Phone", details.phone || "-"],
    ["Date", details.date || "-"],
  ];

  if (!bothParts) {
    rows.push([
      `${otherLabel}`,
      details.otherEmail
        ? `${details.otherName ? `${details.otherName} · ` : ""}${details.otherEmail}`
        : "Not provided",
    ]);
  }

  const seen = new Set<string>();
  for (const r of roles) {
    for (const step of PATHS[r].steps) {
      for (const question of step.questions) {
        if (seen.has(question.id) || question.kind === "files") continue;
        seen.add(question.id);
        rows.push([
          question.number ? `Q${question.number} · ${question.title}` : question.title,
          formatAnswer(question, answers) || "Not answered",
        ]);
      }
    }
  }

  rows.push([
    "Attached files",
    attachments.length ? attachments.map((file) => file.filename).join("\n") : "None",
  ]);

  const heading = `AI transformation questionnaire: ${partLabel}`;
  const subject = `AI transformation questionnaire (${partLabel}) from ${details.companyName}`;

  const error = await sendEnquiryMail({
    heading,
    subject,
    replyTo: details.email,
    rows,
    attachments,
  });

  if (error) return { ok: false, error };

  // The submission is in; a failed invite shouldn't fail it.
  let inviteSent = false;
  if (wantsInvite && !validateInviter(details)) {
    inviteSent = (await sendInviteMail(details, role)) === null;
  }

  return { ok: true, inviteSent };
}
