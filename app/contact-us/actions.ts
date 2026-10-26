"use server";

import { isRateLimited, sendEnquiryMail } from "../components/enquiry-mail";
import { grantThankYouAccess } from "../thank-you/grant-access";
import {
  formatPhone,
  type ContactFormErrors,
  type ContactFormValues,
  validateContactForm,
} from "../components/contact-form-fields";

export type ContactFormResult =
  | { ok: true }
  | { ok: false; errors: ContactFormErrors };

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
    await grantThankYouAccess("contact");
    return { ok: true };
  }

  const values = normalize(input);
  const errors = validateContactForm(values);

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  if (await isRateLimited()) {
    return {
      ok: false,
      errors: {
        submit: "Too many submissions. Please wait a few minutes and try again.",
      },
    };
  }

  const phone = formatPhone(values.phone, values.country);
  const rows: [string, string][] = [
    ["Name", values.fullName],
    ["Email", values.email],
    ["Phone", phone],
    ["Company", values.companyName || "-"],
    ["Services", values.services.join(", ")],
    ["Message", values.message || "-"],
  ];

  const error = await sendEnquiryMail({
    heading: "New website enquiry",
    subject: `New enquiry from ${values.fullName}${
      values.companyName ? ` (${values.companyName})` : ""
    }`,
    replyTo: values.email,
    rows,
  });

  if (error) {
    return { ok: false, errors: { submit: error } };
  }

  await grantThankYouAccess("contact");
  return { ok: true };
}
