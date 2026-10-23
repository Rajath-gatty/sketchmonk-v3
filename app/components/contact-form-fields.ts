// Shared by the contact form (client) and its server action, so both
// validate submissions with the same rules.

export const SERVICES = [
  "AI and Automation",
  "Cybersecurity Products",
  "Business Solutions",
  "Building SaaS Products",
  "Ecommerce Solution",
  "Ed Tech",
  "Health Tech",
  "Bespoke Websites",
  "Other",
] as const;

export type ContactService = (typeof SERVICES)[number];

export function isContactService(value: unknown): value is ContactService {
  return typeof value === "string" && (SERVICES as readonly string[]).includes(value);
}

export type CountryKey = "UAE" | "IN";

export const COUNTRY_CODES: Record<CountryKey, { name: string; code: string; flag: string }> = {
  UAE: { name: "UAE", code: "+971", flag: "🇦🇪" },
  IN: { name: "India", code: "+91", flag: "🇮🇳" },
};

export type ContactFormValues = {
  services: string[];
  fullName: string;
  country: CountryKey;
  phone: string;
  email: string;
  companyName: string;
  message: string;
  consent: boolean;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormValues | "submit", string>>;

export const MAX_LENGTHS = {
  fullName: 120,
  email: 254,
  companyName: 160,
  message: 5000,
} as const;

// Errors are added in the order the fields appear on screen, so the first
// key is the first invalid field.
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.services.length === 0) {
    errors.services = "Please select at least one service";
  } else if (!values.services.every(isContactService)) {
    errors.services = "Please select a valid service";
  }

  if (!values.fullName.trim()) {
    errors.fullName = "Full Name is required";
  } else if (values.fullName.length > MAX_LENGTHS.fullName) {
    errors.fullName = "Full Name is too long";
  }

  if (!(values.country in COUNTRY_CODES)) {
    errors.phone = "Please select a valid country code";
  } else if (!values.phone.trim()) {
    errors.phone = "Phone Number is required";
  } else if (!/^\d{7,14}$/.test(values.phone.replace(/\s+/g, ""))) {
    errors.phone = "Please enter a valid phone number (7-14 digits)";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email.trim()) || values.email.length > MAX_LENGTHS.email) {
    errors.email = "Please enter a valid email address";
  }

  if (values.companyName.length > MAX_LENGTHS.companyName) {
    errors.companyName = "Company Name is too long";
  }

  if (values.message.length > MAX_LENGTHS.message) {
    errors.message = `Message must be under ${MAX_LENGTHS.message} characters`;
  }

  if (!values.consent) {
    errors.consent = "You must consent to be contacted";
  }

  return errors;
}
