// Shared by the PHP2Shell assessment form (client) and its server action, so
// both validate submissions with the same rules.

export const APPLICATION_TYPES = [
  "Website",
  "Custom Enterprise Backend",
  "E-Commerce Storefront",
  "Internal SaaS Portal",
  "Monolithic CMS",
] as const;

export type AssessmentValues = {
  websiteAddress: string;
  applicationType: string;
  email: string;
  companyName: string;
};

export type AssessmentErrors = Partial<Record<keyof AssessmentValues | "submit", string>>;

export const MAX_LENGTHS = {
  websiteAddress: 2048,
  email: 254,
  companyName: 160,
} as const;

// Errors are added in the order the fields appear on screen, so the first
// key is the first invalid field.
export function validateAssessment(values: AssessmentValues): AssessmentErrors {
  const errors: AssessmentErrors = {};

  // Loose check: a domain with a dot, scheme optional, no spaces
  if (!values.websiteAddress.trim()) {
    errors.websiteAddress = "Website Address is required";
  } else if (
    !/^(https?:\/\/)?[^\s/.]+\.[^\s]+$/i.test(values.websiteAddress.trim()) ||
    values.websiteAddress.length > MAX_LENGTHS.websiteAddress
  ) {
    errors.websiteAddress = "Please enter a valid website address";
  }

  if (!(APPLICATION_TYPES as readonly string[]).includes(values.applicationType)) {
    errors.applicationType = "Please select an application type";
  }

  if (!values.email.trim()) {
    errors.email = "Work Email is required";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim()) || values.email.length > MAX_LENGTHS.email) {
    errors.email = "Please enter a valid email address";
  }

  if (!values.companyName.trim()) {
    errors.companyName = "Company Name is required";
  } else if (values.companyName.length > MAX_LENGTHS.companyName) {
    errors.companyName = "Company Name is too long";
  }

  return errors;
}
