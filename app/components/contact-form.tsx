"use client";

import React, { useState, FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { sendContactEnquiry } from "@/app/contact-us/actions";
import {
  COUNTRY_CODES,
  COUNTRY_OPTIONS,
  DEFAULT_COUNTRY,
  MAX_LENGTHS,
  PINNED_COUNTRY_OPTIONS,
  SERVICES,
  validateContactForm,
  type ContactFormErrors,
  type CountryKey,
} from "./contact-form-fields";

export default function ContactForm({
  initialServices = [],
}: {
  initialServices?: string[];
}) {
  // Form states
  const [selectedServices, setSelectedServices] = useState<string[]>(initialServices);
  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState<CountryKey>(DEFAULT_COUNTRY);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  // Honeypot, hidden from people; see sendContactEnquiry
  const [website, setWebsite] = useState("");

  // Status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<ContactFormErrors>({});

  const clearError = (key: keyof ContactFormErrors) => {
    if (!errors[key]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  // Toggle service selection
  const handleServiceToggle = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
    clearError("services");
  };

  const showErrors = (nextErrors: ContactFormErrors) => {
    setErrors(nextErrors);
    const firstErrorKey = Object.keys(nextErrors)[0];
    const errorElement = firstErrorKey && document.getElementById(firstErrorKey);
    if (errorElement) {
      errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // Handle submit
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const values = {
      services: selectedServices,
      fullName,
      country,
      phone,
      email,
      companyName,
      message,
      consent,
    };

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      showErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const result = await sendContactEnquiry({ ...values, website });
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

  const resetForm = () => {
    setSelectedServices(initialServices);
    setFullName("");
    setCountry(DEFAULT_COUNTRY);
    setPhone("");
    setEmail("");
    setCompanyName("");
    setMessage("");
    setConsent(false);
    setWebsite("");
    setIsSuccess(false);
    setErrors({});
  };

  if (isSuccess) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center text-center animate-fade-in">
        <div className="text-emerald-600 dark:text-emerald-400 scale-100 transition animate-bounce">
          <Check className="h-16 w-16 stroke-[3]" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold text-[#20202c] dark:text-[#f4f4f1]">
          Inquiry Sent!
        </h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#626268] dark:text-zinc-400">
          Thank you, <strong className="text-[#20202c] dark:text-white">{fullName}</strong>.
          Your inquiry for <strong className="text-[#20202c] dark:text-white">{selectedServices.join(", ")}</strong> has been received.
          Our friendly team will get back to you within 24 Hours.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="interactive-lift motion-press mt-8 bg-[#20202c] dark:bg-[#f4f4f1] border border-[#20202c] dark:border-[#f4f4f1] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#f4f4f1] dark:text-[#20202c] transition duration-300 hover:bg-transparent dark:hover:bg-transparent hover:text-[#20202c] dark:hover:text-[#f4f4f1] cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h2 className="text-3xl font-medium tracking-tight text-[#20202c] dark:text-[#f4f4f1] sm:text-4xl">
          Get In Touch
        </h2>
        <p className="mt-2 text-sm text-[#626268] dark:text-zinc-400">
          Fill up the form and our team will get back to you within 24 Hours
        </p>
      </div>

      {/* Locked while submitting so the sent values can't be edited mid-request */}
      <fieldset
        disabled={isSubmitting}
        className="min-w-0 space-y-8 transition-opacity duration-200 disabled:pointer-events-none disabled:opacity-60"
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

        {/* Service Selection */}
        <div id="services">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#20202c] dark:text-[#f4f4f1]">
              Service
            </span>
            {errors.services && (
              <span role="alert" className="text-xs font-semibold text-destructive animate-pulse animate-duration-1000">
                {errors.services}
              </span>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {SERVICES.map((service) => {
              const isSelected = selectedServices.includes(service);
              return (
                <button
                  key={service}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleServiceToggle(service)}
                  className={cn(
                    "interactive-lift motion-press border px-4 py-2.5 text-xs font-medium transition duration-200 cursor-pointer",
                    isSelected
                      ? "bg-[#20202c] border-[#20202c] text-[#f4f4f1] dark:bg-[#f4f4f1] dark:border-[#f4f4f1] dark:text-[#20202c]"
                      : "bg-transparent border-[#20202c]/16 text-[#20202c] dark:border-[#f4f4f1]/16 dark:text-[#f4f4f1] hover:border-[#20202c]/30 dark:hover:border-[#f4f4f1]/30"
                  )}
                >
                  {service}
                </button>
              );
            })}
          </div>
        </div>

        {/* Details Inputs */}
        <div className="space-y-6">
          <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#20202c] dark:text-[#f4f4f1]">
            Details
          </span>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* Full Name */}
            <div className="space-y-1.5" id="fullName">
              <input
                type="text"
                placeholder="Full Name"
                aria-label="Full Name"
                aria-invalid={Boolean(errors.fullName)}
                autoComplete="name"
                maxLength={MAX_LENGTHS.fullName}
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  clearError("fullName");
                }}
                className={cn(
                  "w-full border bg-white/90 dark:bg-zinc-950/60 px-4 py-3.5 text-sm transition duration-200 placeholder-[#626268]/45 dark:placeholder-zinc-600 text-[#20202c] dark:text-[#f4f4f1] focus:outline-none focus:ring-2",
                  errors.fullName
                    ? "border-destructive focus:ring-destructive/20 focus:border-destructive"
                    : "border-[#20202c]/16 dark:border-zinc-800 focus:ring-[var(--signal-contrast)]/20 focus:border-[var(--signal-contrast)]"
                )}
              />
              {errors.fullName && (
                <p role="alert" className="text-xs font-semibold text-destructive">{errors.fullName}</p>
              )}
            </div>

            {/* Phone Selector + Input */}
            <div className="space-y-1.5" id="phone">
              <div
                className={cn(
                  "flex border bg-white/90 dark:bg-zinc-950/60 transition duration-200 focus-within:ring-2",
                  errors.phone
                    ? "border-destructive focus-within:ring-destructive/20 focus-within:border-destructive"
                    : "border-[#20202c]/16 dark:border-zinc-800 focus-within:ring-[var(--signal-contrast)]/20 focus-within:border-[var(--signal-contrast)]"
                )}
              >
                {/* Country code: compact "flag +code" label with the native select
                    stretched invisibly over it, so the list shows full country names. */}
                <div className="relative flex shrink-0 items-center gap-1 border-r border-[#20202c]/10 pl-3 pr-6 dark:border-zinc-800">
                  <span aria-hidden="true" className="select-none text-sm">
                    {COUNTRY_CODES[country].flag}
                  </span>
                  <span aria-hidden="true" className="select-none text-xs font-medium tabular-nums text-[#20202c] dark:text-[#f4f4f1]">
                    {COUNTRY_CODES[country].code}
                  </span>
                  <select
                    aria-label={`Country code, ${COUNTRY_CODES[country].name} ${COUNTRY_CODES[country].code}`}
                    autoComplete="tel-country-code"
                    value={country}
                    onChange={(e) => {
                      setCountry(e.target.value as CountryKey);
                      clearError("phone");
                    }}
                    className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
                  >
                    {PINNED_COUNTRY_OPTIONS.map((option) => (
                      <option key={`pinned-${option.iso}`} value={option.iso}>
                        {option.flag} {option.name} ({option.code})
                      </option>
                    ))}
                    <option disabled value="">
                      ──────────
                    </option>
                    {COUNTRY_OPTIONS.filter(
                      (option) => !PINNED_COUNTRY_OPTIONS.includes(option),
                    ).map((option) => (
                      <option key={option.iso} value={option.iso}>
                        {option.flag} {option.name} ({option.code})
                      </option>
                    ))}
                  </select>
                  <span aria-hidden="true" className="pointer-events-none absolute right-2 top-[50%] -translate-y-[50%] text-[8px] text-[#626268]">
                    ▼
                  </span>
                </div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  aria-invalid={Boolean(errors.phone)}
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearError("phone");
                  }}
                  className="w-full bg-transparent px-4 py-3.5 text-sm placeholder-[#626268]/45 dark:placeholder-zinc-600 text-[#20202c] dark:text-[#f4f4f1] focus:outline-none"
                />
              </div>
              {errors.phone && (
                <p role="alert" className="text-xs font-semibold text-destructive">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* Email */}
            <div className="space-y-1.5" id="email">
              <input
                type="email"
                placeholder="Email"
                aria-label="Email"
                aria-invalid={Boolean(errors.email)}
                autoComplete="email"
                maxLength={MAX_LENGTHS.email}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearError("email");
                }}
                className={cn(
                  "w-full border bg-white/90 dark:bg-zinc-950/60 px-4 py-3.5 text-sm transition duration-200 placeholder-[#626268]/45 dark:placeholder-zinc-600 text-[#20202c] dark:text-[#f4f4f1] focus:outline-none focus:ring-2",
                  errors.email
                    ? "border-destructive focus:ring-destructive/20 focus:border-destructive"
                    : "border-[#20202c]/16 dark:border-zinc-800 focus:ring-[var(--signal-contrast)]/20 focus:border-[var(--signal-contrast)]"
                )}
              />
              {errors.email && (
                <p role="alert" className="text-xs font-semibold text-destructive">{errors.email}</p>
              )}
            </div>

            {/* Company Name */}
            <div className="space-y-1.5" id="companyName">
              <input
                type="text"
                placeholder="Company Name (Optional)"
                aria-label="Company Name (Optional)"
                autoComplete="organization"
                maxLength={MAX_LENGTHS.companyName}
                value={companyName}
                onChange={(e) => {
                  setCompanyName(e.target.value);
                  clearError("companyName");
                }}
                className="w-full border border-[#20202c]/16 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/60 px-4 py-3.5 text-sm transition duration-200 placeholder-[#626268]/45 dark:placeholder-zinc-600 text-[#20202c] dark:text-[#f4f4f1] focus:outline-none focus:ring-2 focus:ring-[var(--signal-contrast)]/20 focus:border-[var(--signal-contrast)]"
              />
              {errors.companyName && (
                <p role="alert" className="text-xs font-semibold text-destructive">{errors.companyName}</p>
              )}
            </div>
          </div>

          {/* Message */}
          <div className="space-y-1.5" id="message">
            <textarea
              placeholder="Leave us a message..."
              aria-label="Message"
              maxLength={MAX_LENGTHS.message}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                clearError("message");
              }}
              rows={4}
              className="w-full border border-[#20202c]/16 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/60 px-4 py-3.5 text-sm transition duration-200 placeholder-[#626268]/45 dark:placeholder-zinc-600 text-[#20202c] dark:text-[#f4f4f1] focus:outline-none focus:ring-2 focus:ring-[var(--signal-contrast)]/20 focus:border-[var(--signal-contrast)] resize-y min-h-[100px]"
            />
            {errors.message && (
              <p role="alert" className="text-xs font-semibold text-destructive">{errors.message}</p>
            )}
          </div>

          {/* Consent Checkbox */}
          <div className="space-y-1.5" id="consent">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={consent}
                aria-invalid={Boolean(errors.consent)}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  clearError("consent");
                }}
                className="peer sr-only"
              />
              <div
                className={cn(
                  "mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center border transition duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--signal-contrast)]/40",
                  consent
                    ? "bg-[#20202c] dark:bg-[#f4f4f1] border-[#20202c] dark:border-[#f4f4f1] text-[#f4f4f1] dark:text-[#20202c]"
                    : errors.consent
                      ? "border-destructive bg-destructive/5"
                      : "border-[#20202c]/30 dark:border-zinc-600 bg-white/80 dark:bg-zinc-900 group-hover:border-[#20202c]"
                )}
              >
                {consent && <Check className="h-3 w-3 stroke-[3]" />}
              </div>
              <span className="text-xs leading-relaxed text-[#20202c] dark:text-zinc-300 font-medium select-none">
                I consent to be contacted by sketchmonk regarding my inquiry.
              </span>
            </label>
            {errors.consent && (
              <p role="alert" className="text-xs font-semibold text-destructive pl-7.5">{errors.consent}</p>
            )}
          </div>
        </div>
      </fieldset>

      {errors.submit && (
        <div role="alert" className="bg-destructive/10 p-3 text-sm text-destructive text-center font-medium">
          {errors.submit}
        </div>
      )}

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="interactive-lift motion-press flex w-full sm:w-auto items-center justify-center gap-2 bg-[#20202c] dark:bg-[#f4f4f1] border border-[#20202c] dark:border-[#f4f4f1] px-10 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#f4f4f1] dark:text-[#20202c] transition duration-300 hover:bg-transparent dark:hover:bg-transparent hover:text-[#20202c] dark:hover:text-[#f4f4f1] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit"
          )}
        </button>
      </div>
    </form>
  );
}
