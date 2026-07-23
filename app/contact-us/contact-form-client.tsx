"use client";

import React, { useState, FormEvent } from "react";
import { Mail, MapPin, Phone, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

// List of services as defined in the wireframe image
const SERVICES = [
  "AI and Automation",
  "Cybersecurity Products",
  "Business Solutions",
  "Building SaaS Products",
  "Ecommerce Solution",
  "Ed Tech",
  "Health Tech",
  "Bespoke Websites",
  "Other",
];

type CountryKey = "UAE" | "IN";

const COUNTRY_CODES: Record<CountryKey, { name: string; code: string; flag: string }> = {
  UAE: { name: "UAE", code: "+971", flag: "🇦🇪" },
  IN: { name: "India", code: "+91", flag: "🇮🇳" },
};

export default function ContactFormClient() {
  // Form states
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState<CountryKey>("UAE");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  // Status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Toggle service selection
  const handleServiceToggle = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
    // Clear service error if any
    if (errors.services) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.services;
        return next;
      });
    }
  };

  // Form validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^\d{7,14}$/.test(phone.replace(/\s+/g, ""))) {
      newErrors.phone = "Please enter a valid phone number (7-14 digits)";
    }

    if (!consent) {
      newErrors.consent = "You must consent to be contacted";
    }

    if (selectedServices.length === 0) {
      newErrors.services = "Please select at least one service";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      // Scroll to first error
      const firstErrorKey = Object.keys(errors)[0];
      const errorElement = document.getElementById(firstErrorKey);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setIsSubmitting(true);

    // Mock API submission delay
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSuccess(true);
    } catch (err) {
      console.error("Submission failed", err);
      setErrors({ submit: "Something went wrong. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSelectedServices([]);
    setFullName("");
    setCountry("UAE");
    setPhone("");
    setEmail("");
    setCompanyName("");
    setMessage("");
    setConsent(false);
    setIsSuccess(false);
    setErrors({});
  };

  return (
    <div className="relative w-full overflow-hidden py-12 lg:py-20">
      {/* Dynamic Background Glows */}
      <div className="pointer-events-none absolute -bottom-48 -left-48 -z-10 h-96 w-96 rounded-full bg-[var(--signal)]/20 blur-3xl dark:bg-[var(--signal)]/5" />
      <div className="pointer-events-none absolute top-12 right-12 -z-10 h-[500px] w-[500px] rounded-full bg-[var(--signal-contrast)]/8 blur-[120px] dark:bg-[var(--signal-contrast)]/5" />

      <div className="site-container grid gap-12 lg:grid-cols-[1.1fr_1.3fr] lg:items-start">
        {/* Left Column: Contact info */}
        <div className="space-y-10 lg:sticky lg:top-32 animate-fade-in order-2 lg:order-1">
          {/* Write to us */}
          <div className="flex gap-4">
            <div className="text-[var(--signal-contrast)] mt-1.5 shrink-0">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-[#20202c] dark:text-[#f4f4f1]">Write to us</h3>
              <p className="mt-1 text-sm text-[#626268] dark:text-zinc-400">
                Our friendly team is here to help
              </p>
              <a
                href="mailto:Sales@sketchmonk.com"
                className="mt-2.5 inline-block text-base font-medium text-[var(--signal-contrast)] hover:underline dark:text-[#a594fd]"
              >
                Sales@sketchmonk.com
              </a>
            </div>
          </div>

          {/* Visit Us */}
          <div className="flex gap-4">
            <div className="text-[var(--signal-contrast)] mt-1.5 shrink-0">
              <MapPin className="h-6 w-6" />
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-[#20202c] dark:text-[#f4f4f1]">Visit Us</h3>
                <p className="mt-1 text-sm text-[#626268] dark:text-zinc-400">
                  Come say hello at our office HQ
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#20202c] dark:text-[#f4f4f1]">UAE</h4>
                <p className="mt-1 text-sm leading-relaxed text-[#626268] dark:text-zinc-400">
                  6.13, Za&apos;abeel 1, Zaa&apos;beel Palace St, Dubai -<br />
                  United Arab Emirates
                </p>
                <div className="flex gap-4 items-center">
                  <div className="text-[var(--signal-contrast)] mt-1 shrink-0">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="mt-1 space-y-1">
                      <a
                        href="tel:+971585465206"
                        className="block text-sm font-medium text-[#20202c] hover:text-[var(--signal-contrast)] dark:text-[#f4f4f1] dark:hover:text-[#a594fd] transition"
                      >
                        +971 58 546 5206
                      </a>
                    </div>
                    <p className="mt-1 text-sm text-[#626268] dark:text-zinc-400">
                      Mon-Fri 8am to 8pm
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#20202c] dark:text-[#f4f4f1]">India</h4>
                <p className="mt-1 text-sm leading-relaxed text-[#626268] dark:text-zinc-400">
                  Tank Shore Rd, EWS Colony, Stage 2, BTM Layout,<br />
                  Bengaluru, Karnataka 560076
                </p>
                <div className="flex gap-4 items-center">
                  <div className="text-[var(--signal-contrast)] mt-1 shrink-0">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="mt-1 space-y-1">
                      <a
                        href="tel:+919505366819"
                        className="block text-sm font-medium text-[#20202c] hover:text-[var(--signal-contrast)] dark:text-[#f4f4f1] dark:hover:text-[#a594fd] transition"
                      >
                        +91 95053 66819
                      </a>
                    </div>
                    <p className="mt-1 text-sm text-[#626268] dark:text-zinc-400">
                      Mon-Fri 8am to 8pm
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call us */}
          {/* <div className="flex gap-4">
            <div className="text-[var(--signal-contrast)] mt-1.5 shrink-0">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-[#20202c] dark:text-[#f4f4f1]">Call us</h3>
              <p className="mt-1 text-sm text-[#626268] dark:text-zinc-400">
                Mon-Fri 8am to 8pm
              </p>
              <div className="mt-3 space-y-1">
                <a
                  href="tel:+971585465206"
                  className="block text-sm font-medium text-[#20202c] hover:text-[var(--signal-contrast)] dark:text-[#f4f4f1] dark:hover:text-[#a594fd] transition"
                >
                  +971 58 546 5206
                </a>
                <a
                  href="tel:+919505366819"
                  className="block text-sm font-medium text-[#20202c] hover:text-[var(--signal-contrast)] dark:text-[#f4f4f1] dark:hover:text-[#a594fd] transition"
                >
                  +91 95053 66819
                </a>
              </div>
            </div>
          </div> */}
        </div>

        {/* Right Column: Form Container */}
        <div className="interactive-card premium-sheen w-full border border-[#20202c]/16 bg-[#f0f0ef] p-6 sm:p-10 dark:border-zinc-800 dark:bg-[#131516] order-1 lg:order-2">
          {isSuccess ? (
            /* Success Feedback Animation */
            <div className="flex min-h-[400px] flex-col items-center justify-center text-center animate-fade-in">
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
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {/* Header */}
              <div>
                <h2 className="text-3xl font-medium tracking-tight text-[#20202c] dark:text-[#f4f4f1] sm:text-4xl">
                  Get In Touch
                </h2>
                <p className="mt-2 text-sm text-[#626268] dark:text-zinc-400">
                  Fill up the form and our team will get back to you within 24 Hours
                </p>
              </div>

              {/* Service Selection */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#20202c] dark:text-[#f4f4f1]">
                    Service
                  </span>
                  {errors.services && (
                    <span className="text-xs font-semibold text-destructive animate-pulse animate-duration-1000">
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
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: "" }));
                      }}
                      className={cn(
                        "w-full border bg-white/90 dark:bg-zinc-950/60 px-4 py-3.5 text-sm transition duration-200 placeholder-[#626268]/45 dark:placeholder-zinc-600 text-[#20202c] dark:text-[#f4f4f1] focus:outline-none focus:ring-2",
                        errors.fullName
                          ? "border-destructive focus:ring-destructive/20 focus:border-destructive"
                          : "border-[#20202c]/16 dark:border-zinc-800 focus:ring-[var(--signal-contrast)]/20 focus:border-[var(--signal-contrast)]"
                      )}
                    />
                    {errors.fullName && (
                      <p className="text-xs font-semibold text-destructive">{errors.fullName}</p>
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
                      {/* Custom dropdown */}
                      <div className="relative flex items-center pl-3">
                        <span className="text-sm select-none pr-1">
                          {COUNTRY_CODES[country].flag}
                        </span>
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value as CountryKey)}
                          className="bg-transparent pr-5 text-xs font-medium text-[#20202c] dark:text-[#f4f4f1] border-none focus:outline-none cursor-pointer appearance-none"
                        >
                          <option value="UAE">UAE (+971)</option>
                          <option value="IN">IN (+91)</option>
                        </select>
                        <span className="pointer-events-none absolute right-1.5 top-[50%] -translate-y-[50%] text-[8px] text-[#626268]">
                          ▼
                        </span>
                      </div>
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                        }}
                        className="w-full bg-transparent px-4 py-3.5 text-sm placeholder-[#626268]/45 dark:placeholder-zinc-600 text-[#20202c] dark:text-[#f4f4f1] focus:outline-none"
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-xs font-semibold text-destructive">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Email */}
                  <div className="space-y-1.5" id="email">
                    <input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      className={cn(
                        "w-full border bg-white/90 dark:bg-zinc-950/60 px-4 py-3.5 text-sm transition duration-200 placeholder-[#626268]/45 dark:placeholder-zinc-600 text-[#20202c] dark:text-[#f4f4f1] focus:outline-none focus:ring-2",
                        errors.email
                          ? "border-destructive focus:ring-destructive/20 focus:border-destructive"
                          : "border-[#20202c]/16 dark:border-zinc-800 focus:ring-[var(--signal-contrast)]/20 focus:border-[var(--signal-contrast)]"
                      )}
                    />
                    {errors.email && (
                      <p className="text-xs font-semibold text-destructive">{errors.email}</p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <input
                      type="text"
                      placeholder="Company Name (Optional)"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full border border-[#20202c]/16 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/60 px-4 py-3.5 text-sm transition duration-200 placeholder-[#626268]/45 dark:placeholder-zinc-600 text-[#20202c] dark:text-[#f4f4f1] focus:outline-none focus:ring-2 focus:ring-[var(--signal-contrast)]/20 focus:border-[var(--signal-contrast)]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <textarea
                    placeholder="Leave us a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="w-full border border-[#20202c]/16 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/60 px-4 py-3.5 text-sm transition duration-200 placeholder-[#626268]/45 dark:placeholder-zinc-600 text-[#20202c] dark:text-[#f4f4f1] focus:outline-none focus:ring-2 focus:ring-[var(--signal-contrast)]/20 focus:border-[var(--signal-contrast)] resize-y min-h-[100px]"
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="space-y-1.5" id="consent">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) setErrors((prev) => ({ ...prev, consent: "" }));
                      }}
                      className="sr-only"
                    />
                    <div
                      className={cn(
                        "mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center border transition duration-200",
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
                    <p className="text-xs font-semibold text-destructive pl-7.5">{errors.consent}</p>
                  )}
                </div>
              </div>

              {errors.submit && (
                <div className="bg-destructive/10 p-3 text-sm text-destructive text-center font-medium">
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
          )}
        </div>
      </div>
    </div>
  );
}
