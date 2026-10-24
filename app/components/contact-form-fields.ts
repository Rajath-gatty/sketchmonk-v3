// Shared by the contact form (client) and its server action, so both
// validate submissions with the same rules.

import {
  getCountryCallingCode,
  isPossiblePhoneNumber,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";
import { COUNTRY_NAMES } from "./country-names";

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

export type CountryKey = CountryCode;

export const DEFAULT_COUNTRY: CountryKey = "AE";

// Shown at the top of the dropdown, above the full alphabetical list.
const PINNED_COUNTRIES: CountryKey[] = ["AE", "IN"];

export type CountryOption = {
  iso: CountryKey;
  name: string;
  code: string;
  flag: string;
};

// Builds the emoji flag from the two regional-indicator letters of the ISO code.
function flagFor(iso: string) {
  return String.fromCodePoint(
    ...[...iso.toUpperCase()].map((char) => 0x1f1e6 + char.charCodeAt(0) - 65),
  );
}

const toOption = ([iso, name]: readonly [CountryKey, string]): CountryOption => ({
  iso,
  name,
  code: `+${getCountryCallingCode(iso)}`,
  flag: flagFor(iso),
});

export const COUNTRY_OPTIONS: CountryOption[] = COUNTRY_NAMES.map(toOption);

export const PINNED_COUNTRY_OPTIONS: CountryOption[] = PINNED_COUNTRIES.map(
  (iso) => COUNTRY_OPTIONS.find((option) => option.iso === iso)!,
);

export const COUNTRY_CODES = Object.fromEntries(
  COUNTRY_OPTIONS.map((option) => [option.iso, option]),
) as Record<CountryKey, CountryOption>;

export function isCountryKey(value: unknown): value is CountryKey {
  return typeof value === "string" && value in COUNTRY_CODES;
}

/** International format for the enquiry email, e.g. "+971 58 546 5206". */
export function formatPhone(phone: string, country: CountryKey) {
  return (
    parsePhoneNumberFromString(phone, country)?.formatInternational() ??
    `${COUNTRY_CODES[country].code} ${phone}`
  );
}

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

  if (!isCountryKey(values.country)) {
    errors.phone = "Please select a valid country code";
  } else if (!values.phone.trim()) {
    errors.phone = "Phone Number is required";
  } else if (
    !/^\+?[\d\s()-]+$/.test(values.phone.trim()) ||
    !isPossiblePhoneNumber(values.phone, values.country)
  ) {
    errors.phone = `Please enter a valid ${COUNTRY_CODES[values.country].name} phone number`;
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
