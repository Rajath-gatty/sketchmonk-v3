"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { THANK_YOU_PATH } from "@/app/thank-you/access";
import { requestRiskAssessment } from "./actions";
import {
  APPLICATION_TYPES,
  MAX_LENGTHS,
  validateAssessment,
  type AssessmentErrors,
  type AssessmentValues,
} from "./assessment-fields";

const EMPTY_VALUES: AssessmentValues = {
  websiteAddress: "",
  applicationType: "",
  email: "",
  companyName: "",
};

// "light" sits on the page's assessment section, "dark" in the scroll popup
type Tone = "light" | "dark";

const TONES = {
  light: {
    grid: "grid gap-6 sm:grid-cols-2",
    field:
      "w-full border bg-white/90 px-4 py-3.5 text-sm text-[#20202c] placeholder-[#626268]/45 transition duration-200 focus:outline-none focus:ring-2",
    fieldValid:
      "border-[#20202c]/16 focus:border-[var(--signal-contrast)] focus:ring-[var(--signal-contrast)]/20",
    fieldInvalid: "border-destructive focus:border-destructive focus:ring-destructive/20",
    label: "block text-xs font-bold uppercase tracking-[0.16em] text-[#20202c]",
    error: "text-xs font-semibold text-destructive",
    submitError: "bg-destructive/10 p-3 text-center text-sm font-medium text-destructive",
    button:
      "interactive-lift motion-press flex w-full cursor-pointer items-center justify-center gap-2 border border-red-600 bg-red-600 px-10 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:border-red-700 hover:bg-red-700 disabled:pointer-events-none disabled:opacity-50 sm:w-auto",
  },
  dark: {
    grid: "grid gap-x-6 gap-y-4 min-[400px]:grid-cols-2",
    field:
      "w-full border bg-[#dcdcdc] px-3 py-2.5 text-sm text-[#20202c] placeholder-[#626268]/60 transition duration-200 focus:outline-none focus:ring-2",
    fieldValid: "border-transparent focus:border-red-500 focus:ring-red-500/40",
    fieldInvalid: "border-red-400 focus:border-red-400 focus:ring-red-400/40",
    label: "block text-left text-[11px] font-medium uppercase tracking-[0.08em] text-zinc-200",
    error: "text-left text-xs font-semibold text-red-300",
    submitError: "bg-red-500/15 p-3 text-center text-sm font-medium text-red-200",
    button:
      "motion-press mx-auto flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#e3241d] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(255,45,35,0.55)] transition duration-300 hover:bg-[#c81e18] disabled:pointer-events-none disabled:opacity-50",
  },
} as const;

const fieldClassName = (tone: Tone, hasError: boolean) =>
  cn(TONES[tone].field, hasError ? TONES[tone].fieldInvalid : TONES[tone].fieldValid);

function FieldLabel({
  tone,
  htmlFor,
  children,
}: {
  tone: Tone;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className={TONES[tone].label}>
      {children}
    </label>
  );
}

function FieldError({ tone, message }: { tone: Tone; message?: string }) {
  return message ? (
    <p role="alert" className={TONES[tone].error}>
      {message}
    </p>
  ) : null;
}

export default function AssessmentForm({
  tone = "light",
  submitLabel = "Start Assessment",
}: {
  tone?: Tone;
  submitLabel?: string;
}) {
  const router = useRouter();
  // The page and the popup both render this form, so field ids need a prefix
  const idPrefix = useId();
  const fieldId = (key: keyof AssessmentValues) => `${idPrefix}-${key}`;
  const [values, setValues] = useState<AssessmentValues>(EMPTY_VALUES);
  // Honeypot, hidden from people; see requestRiskAssessment
  const [website, setWebsite] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<AssessmentErrors>({});

  const update = (key: keyof AssessmentValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (!errors[key]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const showErrors = (nextErrors: AssessmentErrors) => {
    setErrors(nextErrors);
    const firstErrorKey = Object.keys(nextErrors)[0] as keyof AssessmentErrors | undefined;
    const errorElement =
      firstErrorKey && firstErrorKey !== "submit" && document.getElementById(fieldId(firstErrorKey));
    if (errorElement) {
      errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
      errorElement.focus({ preventScroll: true });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validateAssessment(values);
    if (Object.keys(validationErrors).length > 0) {
      showErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const result = await requestRiskAssessment({ ...values, website });
      if (result.ok) {
        // Stay locked while navigating so the form can't be sent twice
        router.push(THANK_YOU_PATH);
        return;
      }
      showErrors(result.errors);
    } catch (err) {
      console.error("Submission failed", err);
      setErrors({ submit: "Something went wrong. Please try again." });
    }
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="space-y-8">
      {/* Locked while submitting so the sent values can't be edited mid-request */}
      <fieldset
        disabled={isSubmitting}
        className="min-w-0 space-y-6 transition-opacity duration-200 disabled:pointer-events-none disabled:opacity-60"
      >
        {/* Honeypot: off-screen and skipped by keyboard and screen readers */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </label>
        </div>

        <div className={TONES[tone].grid}>
          <div className="space-y-2">
            <FieldLabel tone={tone} htmlFor={fieldId("websiteAddress")}>Website Address</FieldLabel>
            <input
              id={fieldId("websiteAddress")}
              type="text"
              inputMode="url"
              placeholder="yourcompany.com"
              autoComplete="url"
              maxLength={MAX_LENGTHS.websiteAddress}
              aria-invalid={Boolean(errors.websiteAddress)}
              value={values.websiteAddress}
              onChange={(e) => update("websiteAddress", e.target.value)}
              className={fieldClassName(tone, Boolean(errors.websiteAddress))}
            />
            <FieldError tone={tone} message={errors.websiteAddress} />
          </div>

          <div className="space-y-2">
            <FieldLabel tone={tone} htmlFor={fieldId("applicationType")}>Core Application Type</FieldLabel>
            <div className="relative">
              <select
                id={fieldId("applicationType")}
                value={values.applicationType}
                aria-invalid={Boolean(errors.applicationType)}
                onChange={(e) => update("applicationType", e.target.value)}
                className={cn(
                  fieldClassName(tone, Boolean(errors.applicationType)),
                  "cursor-pointer appearance-none pr-10",
                  !values.applicationType && "text-[#626268]/70",
                )}
              >
                <option value="" disabled>
                  Select application type
                </option>
                {APPLICATION_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#626268]" />
            </div>
            <FieldError tone={tone} message={errors.applicationType} />
          </div>

          <div className="space-y-2">
            <FieldLabel tone={tone} htmlFor={fieldId("email")}>Work Email</FieldLabel>
            <input
              id={fieldId("email")}
              type="email"
              placeholder="name@company.com"
              autoComplete="email"
              maxLength={MAX_LENGTHS.email}
              aria-invalid={Boolean(errors.email)}
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              className={fieldClassName(tone, Boolean(errors.email))}
            />
            <FieldError tone={tone} message={errors.email} />
          </div>

          <div className="space-y-2">
            <FieldLabel tone={tone} htmlFor={fieldId("companyName")}>Company Name</FieldLabel>
            <input
              id={fieldId("companyName")}
              type="text"
              placeholder="Company Name"
              autoComplete="organization"
              maxLength={MAX_LENGTHS.companyName}
              aria-invalid={Boolean(errors.companyName)}
              value={values.companyName}
              onChange={(e) => update("companyName", e.target.value)}
              className={fieldClassName(tone, Boolean(errors.companyName))}
            />
            <FieldError tone={tone} message={errors.companyName} />
          </div>
        </div>
      </fieldset>

      {errors.submit && (
        <div role="alert" className={TONES[tone].submitError}>
          {errors.submit}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={TONES[tone].button}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          submitLabel
        )}
      </button>
    </form>
  );
}
