import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/app/components/contact-form";

export default function ContactFormClient({
  initialServices,
}: {
  initialServices?: string[];
}) {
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
          <ContactForm initialServices={initialServices} />
        </div>
      </div>
    </div>
  );
}
