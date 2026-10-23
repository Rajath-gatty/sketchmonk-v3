"use client";

import { useState, type FormEvent } from "react";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { requestRiskAssessment } from "./actions";
import {
  APPLICATION_TYPES,
  MAX_LENGTHS,
  PHP_VARIANTS,
  validateAssessment,
  type AssessmentErrors,
  type AssessmentValues,
} from "./assessment-fields";

const EMPTY_VALUES: AssessmentValues = {
  phpVariant: "",
  applicationType: "",
  email: "",
  companyName: "",
};

const fieldClassName = (hasError: boolean) =>
  cn(
    "w-full border bg-white/90 px-4 py-3.5 text-sm text-[#20202c] placeholder-[#626268]/45 transition duration-200 focus:outline-none focus:ring-2",
    hasError
      ? "border-destructive focus:border-destructive focus:ring-destructive/20"
      : "border-[#20202c]/16 focus:border-[var(--signal-contrast)] focus:ring-[var(--signal-contrast)]/20",
  );

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-xs font-bold uppercase tracking-[0.16em] text-[#20202c]"
    >
      {children}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? (
    <p role="alert" className="text-xs font-semibold text-destructive">
      {message}
    </p>
  ) : null;
}

export default function AssessmentForm() {
  const [values, setValues] = useState<AssessmentValues>(EMPTY_VALUES);
  // Honeypot, hidden from people; see requestRiskAssessment
  const [website, setWebsite] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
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
    const firstErrorKey = Object.keys(nextErrors)[0];
    const errorElement = firstErrorKey && document.getElementById(firstErrorKey);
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
        setIsSuccess(true);
      } else {
        showErrors(result.errors);
      }
    } catch (err) {
      console.error("Submission failed", err);
      setErrors({ submit: "Something went wrong. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center text-center animate-fade-in">
        <div className="text-emerald-600">
          <Check className="h-16 w-16 stroke-[3]" />
        </div>
        <h3 className="mt-6 text-2xl font-semibold text-[#20202c]">
          Assessment Request Received
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#626268]">
          Thank you, <strong className="text-[#20202c]">{values.companyName}</strong>.
          Our engineering team will reach out at{" "}
          <strong className="text-[#20202c]">{values.email}</strong> to begin your
          infrastructure risk assessment.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(EMPTY_VALUES);
            setWebsite("");
            setIsSuccess(false);
          }}
          className="interactive-lift motion-press mt-8 cursor-pointer border border-[#20202c] bg-[#20202c] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#f4f4f1] transition duration-300 hover:bg-transparent hover:text-[#20202c]"
        >
          Submit another request
        </button>
      </div>
    );
  }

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

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <FieldLabel htmlFor="phpVariant">Current PHP Variant in Production</FieldLabel>
            <div className="relative">
              <select
                id="phpVariant"
                value={values.phpVariant}
                aria-invalid={Boolean(errors.phpVariant)}
                onChange={(e) => update("phpVariant", e.target.value)}
                className={cn(
                  fieldClassName(Boolean(errors.phpVariant)),
                  "cursor-pointer appearance-none pr-10",
                  !values.phpVariant && "text-[#626268]/70",
                )}
              >
                <option value="" disabled>
                  Select variant
                </option>
                {PHP_VARIANTS.map((variant) => (
                  <option key={variant} value={variant}>
                    {variant}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#626268]" />
            </div>
            <FieldError message={errors.phpVariant} />
          </div>

          <div className="space-y-2">
            <FieldLabel htmlFor="applicationType">Core Application Type</FieldLabel>
            <div className="relative">
              <select
                id="applicationType"
                value={values.applicationType}
                aria-invalid={Boolean(errors.applicationType)}
                onChange={(e) => update("applicationType", e.target.value)}
                className={cn(
                  fieldClassName(Boolean(errors.applicationType)),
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
            <FieldError message={errors.applicationType} />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <FieldLabel htmlFor="email">Work Email</FieldLabel>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              autoComplete="email"
              maxLength={MAX_LENGTHS.email}
              aria-invalid={Boolean(errors.email)}
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              className={fieldClassName(Boolean(errors.email))}
            />
            <FieldError message={errors.email} />
          </div>

          <div className="space-y-2">
            <FieldLabel htmlFor="companyName">Company Name</FieldLabel>
            <input
              id="companyName"
              type="text"
              placeholder="Company Name"
              autoComplete="organization"
              maxLength={MAX_LENGTHS.companyName}
              aria-invalid={Boolean(errors.companyName)}
              value={values.companyName}
              onChange={(e) => update("companyName", e.target.value)}
              className={fieldClassName(Boolean(errors.companyName))}
            />
            <FieldError message={errors.companyName} />
          </div>
        </div>
      </fieldset>

      {errors.submit && (
        <div role="alert" className="bg-destructive/10 p-3 text-center text-sm font-medium text-destructive">
          {errors.submit}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="interactive-lift motion-press flex w-full cursor-pointer items-center justify-center gap-2 border border-[#20202c] bg-[#20202c] px-10 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#f4f4f1] transition duration-300 hover:bg-transparent hover:text-[#20202c] disabled:pointer-events-none disabled:opacity-50 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Authorize Immediate Risk Assessment"
        )}
      </button>
    </form>
  );
}
