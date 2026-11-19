import { headers } from "next/headers";
import { Resend } from "resend";

// Shared by the website's enquiry server actions (contact form, PHP2Shell
// assessment) so they rate-limit and deliver mail the same way.

// Resend's shared test sender. It can only deliver to the Resend account
// owner's address, so set RESEND_FROM once the sending domain is verified.
const DEFAULT_FROM = "Sketchmonk Website <onboarding@resend.dev>";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

// Best-effort, per server instance: it resets on restart and is not shared
// across serverless instances, but it stops a single client hammering the form.
const submissionsByIp = new Map<string, number[]>();

export async function isRateLimited() {
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  const now = Date.now();
  const recent = (submissionsByIp.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    submissionsByIp.set(ip, recent);
    return true;
  }

  recent.push(now);
  submissionsByIp.set(ip, recent);
  return false;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type MailAttachment = { filename: string; content: Buffer };

// Sends one mail through Resend. Without `to` it goes to the team inbox(es)
// in RESEND_EMAIL. Returns an error message for the visitor, or null once
// the mail is sent.
export async function sendMail({
  to,
  subject,
  replyTo,
  text,
  html,
  attachments,
}: {
  to?: string;
  subject: string;
  replyTo: string;
  text: string;
  html: string;
  attachments?: MailAttachment[];
}): Promise<string | null> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipients = to
    ? [to]
    : process.env.RESEND_EMAIL?.split(",")
        .map((address) => address.trim())
        .filter(Boolean);

  if (!apiKey || !recipients?.length) {
    console.error("Enquiry mail: RESEND_API_KEY or RESEND_EMAIL is not set.");
    return "Something went wrong. Please try again later.";
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM || DEFAULT_FROM,
    to: recipients,
    replyTo,
    subject,
    text,
    html,
    attachments: attachments?.length ? attachments : undefined,
  });

  if (error) {
    console.error("Enquiry mail: Resend failed to send.", error);
    return "Something went wrong. Please try again.";
  }

  return null;
}

// Renders a submission as a two-column table of label / value rows.
export function renderEnquiryMail({
  heading,
  rows,
}: {
  heading: string;
  rows: [string, string][];
}) {
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `
    <h2 style="margin:0 0 16px;font-family:sans-serif">${escapeHtml(heading)}</h2>
    <table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
      ${rows
        .map(
          ([label, value]) => `
        <tr>
          <td style="vertical-align:top;font-weight:600;border-bottom:1px solid #eee">${escapeHtml(label)}</td>
          <td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(value)}</td>
        </tr>`,
        )
        .join("")}
    </table>`;

  return { text, html };
}

// Mails a submission to the team.
export async function sendEnquiryMail({
  heading,
  subject,
  replyTo,
  rows,
  attachments,
}: {
  heading: string;
  subject: string;
  replyTo: string;
  rows: [string, string][];
  attachments?: MailAttachment[];
}): Promise<string | null> {
  const { text, html } = renderEnquiryMail({ heading, rows });
  return sendMail({ subject, replyTo, text, html, attachments });
}

export { escapeHtml };
