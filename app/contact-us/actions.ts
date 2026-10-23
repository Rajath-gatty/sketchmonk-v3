"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import {
  COUNTRY_CODES,
  type ContactFormErrors,
  type ContactFormValues,
  validateContactForm,
} from "../components/contact-form-fields";

export type ContactFormResult =
  | { ok: true }
  | { ok: false; errors: ContactFormErrors };

// Resend's shared test sender. It can only deliver to the Resend account
// owner's address, so set RESEND_FROM once the sending domain is verified.
const DEFAULT_FROM = "Sketchmonk Website <onboarding@resend.dev>";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

// Best-effort, per server instance: it resets on restart and is not shared
// across serverless instances, but it stops a single client hammering the form.
const submissionsByIp = new Map<string, number[]>();

function isRateLimited(ip: string) {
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

// Values arrive from the network, so coerce them before validating.
function normalize(input: unknown): ContactFormValues {
  const raw = (input ?? {}) as Record<string, unknown>;
  const text = (value: unknown) => (typeof value === "string" ? value : "");

  return {
    services: Array.isArray(raw.services)
      ? raw.services.filter((service): service is string => typeof service === "string")
      : [],
    fullName: text(raw.fullName).trim(),
    country: text(raw.country) as ContactFormValues["country"],
    phone: text(raw.phone).trim(),
    email: text(raw.email).trim(),
    companyName: text(raw.companyName).trim(),
    message: text(raw.message).trim(),
    consent: raw.consent === true,
  };
}

export async function sendContactEnquiry(
  input: ContactFormValues & { website?: string },
): Promise<ContactFormResult> {
  // Honeypot: the field is hidden from people, so only bots fill it in.
  // Pretend it worked so they don't retry.
  if (input?.website) {
    return { ok: true };
  }

  const values = normalize(input);
  const errors = validateContactForm(values);

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return {
      ok: false,
      errors: {
        submit: "Too many submissions. Please wait a few minutes and try again.",
      },
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipients = process.env.RESEND_EMAIL?.split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  if (!apiKey || !recipients?.length) {
    console.error("Contact form: RESEND_API_KEY or RESEND_EMAIL is not set.");
    return {
      ok: false,
      errors: { submit: "Something went wrong. Please try again later." },
    };
  }

  const phone = `${COUNTRY_CODES[values.country].code} ${values.phone}`;
  const rows: [string, string][] = [
    ["Name", values.fullName],
    ["Email", values.email],
    ["Phone", phone],
    ["Company", values.companyName || "-"],
    ["Services", values.services.join(", ")],
    ["Message", values.message || "-"],
  ];

  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `
    <h2 style="margin:0 0 16px;font-family:sans-serif">New website enquiry</h2>
    <table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
      ${rows
        .map(
          ([label, value]) => `
        <tr>
          <td style="vertical-align:top;font-weight:600;border-bottom:1px solid #eee">${label}</td>
          <td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(value)}</td>
        </tr>`,
        )
        .join("")}
    </table>`;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM || DEFAULT_FROM,
    to: recipients,
    replyTo: values.email,
    subject: `New enquiry from ${values.fullName}${
      values.companyName ? ` (${values.companyName})` : ""
    }`,
    text,
    html,
  });

  if (error) {
    console.error("Contact form: Resend failed to send.", error);
    return {
      ok: false,
      errors: { submit: "Something went wrong. Please try again." },
    };
  }

  return { ok: true };
}
