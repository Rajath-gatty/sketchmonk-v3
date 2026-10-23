// Shared by the PHP2Shell assessment form (client) and its server action, so
// both validate submissions with the same rules.

export const PHP_VARIANTS = [
  "PHP 5.x or 7.x (EOL)",
  "PHP 8.0-8.1 (EOL)",
  "PHP 8.2+ (Supported)",
  "Unknown",
] as const;

export const APPLICATION_TYPES = [
  "Custom Enterprise Backend",
  "E-Commerce Storefront",
  "Internal SaaS Portal",
  "Monolithic CMS",
] as const;

export type AssessmentValues = {
  phpVariant: string;
  applicationType: string;
  email: string;
  companyName: string;
};

export type AssessmentErrors = Partial<Record<keyof AssessmentValues | "submit", string>>;

export const MAX_LENGTHS = {
  email: 254,
  companyName: 160,
} as const;

// Errors are added in the order the fields appear on screen, so the first
// key is the first invalid field.
export function validateAssessment(values: AssessmentValues): AssessmentErrors {
  const errors: AssessmentErrors = {};

  if (!(PHP_VARIANTS as readonly string[]).includes(values.phpVariant)) {
    errors.phpVariant = "Please select your PHP variant";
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
