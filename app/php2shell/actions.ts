"use server";

import { isRateLimited, sendEnquiryMail } from "../components/enquiry-mail";
import { grantThankYouAccess } from "../thank-you/grant-access";
import {
  type AssessmentErrors,
  type AssessmentValues,
  validateAssessment,
} from "./assessment-fields";

export type AssessmentResult =
  | { ok: true }
  | { ok: false; errors: AssessmentErrors };

// Values arrive from the network, so coerce them before validating.
function normalize(input: unknown): AssessmentValues {
  const raw = (input ?? {}) as Record<string, unknown>;
  const text = (value: unknown) => (typeof value === "string" ? value : "");

  return {
    websiteAddress: text(raw.websiteAddress).trim(),
    applicationType: text(raw.applicationType),
    email: text(raw.email).trim(),
    companyName: text(raw.companyName).trim(),
  };
}

export async function requestRiskAssessment(
  input: AssessmentValues & { website?: string },
): Promise<AssessmentResult> {
  // Honeypot: the field is hidden from people, so only bots fill it in.
  // Pretend it worked so they don't retry.
  if (input?.website) {
    await grantThankYouAccess("php2shell");
    return { ok: true };
  }

  const values = normalize(input);
  const errors = validateAssessment(values);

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

  const error = await sendEnquiryMail({
    heading: "New PHP2Shell risk assessment request",
    subject: `PHP2Shell assessment request from ${values.companyName}`,
    replyTo: values.email,
    rows: [
      ["Company", values.companyName],
      ["Work Email", values.email],
      ["Website", values.websiteAddress],
      ["Application Type", values.applicationType],
    ],
  });

  if (error) {
    return { ok: false, errors: { submit: error } };
  }

  await grantThankYouAccess("php2shell");
  return { ok: true };
}
