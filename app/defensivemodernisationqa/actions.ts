"use server";

import { isRateLimited, sendEnquiryMail, type MailAttachment } from "../components/enquiry-mail";
import {
  ATTACHMENTS,
  EMPTY_DETAILS,
  STEPS,
  formatAnswer,
  hasAllowedExtension,
  isCompromise,
  sanitizeAnswers,
  validateDetails,
  type Details,
} from "./questions";

export type QuestionnaireResult = { ok: true } | { ok: false; error: string };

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

// The form posts FormData: a JSON "payload" plus any attached "files".
export async function submitDefensiveModernisationQuestionnaire(
  formData: FormData,
): Promise<QuestionnaireResult> {
  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(String(formData.get("payload") ?? "{}"));
  } catch {
    return { ok: false, error: GENERIC_ERROR };
  }

  // Honeypot: the field is hidden from people, so only bots fill it in.
  // Pretend it worked so they don't retry.
  if (payload.website) return { ok: true };

  const details = normalizeDetails(payload.details);
  if (Object.keys(validateDetails(details)).length > 0) {
    return { ok: false, error: "Check your details on step 01 and try again." };
  }

  const answers = sanitizeAnswers(payload.answers);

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

  const rows: [string, string][] = [
    ["Company", details.companyName],
    ["Industry", details.industry || "-"],
    ["Name", details.fullName],
    ["Role / title", details.jobTitle || "-"],
    ["Email", details.email],
    ["Phone", details.phone || "-"],
    ["Technical contact", details.technicalContact || "Same as above"],
    ["Date", details.date || "-"],
  ];

  for (const step of STEPS) {
    for (const question of step.questions) {
      if (question.kind === "files") continue;
      rows.push([
        question.number ? `Q${question.number} · ${question.title}` : question.title,
        formatAnswer(question, answers) || "Not answered",
      ]);
    }
  }

  rows.push([
    "Attached files",
    attachments.length ? attachments.map((file) => file.filename).join("\n") : "None",
  ]);

  // Q24: a live or suspected compromise goes to incident response first
  const urgent = isCompromise(answers);
  const heading = `${urgent ? "URGENT: possible compromise. " : ""}Defensive Modernization Sprint questionnaire`;
  const subject = `${urgent ? "URGENT: possible compromise · " : ""}Defensive modernization questionnaire from ${details.companyName}`;

  const error = await sendEnquiryMail({
    heading,
    subject,
    replyTo: details.email,
    rows,
    attachments,
  });

  return error ? { ok: false, error } : { ok: true };
}
