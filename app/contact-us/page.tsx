import type { Metadata } from "next";
import { PageShell, JsonLd } from "../components/page-sections";
import { shareImage, siteUrl } from "../content/site";
import { isContactService } from "../components/contact-form-fields";
import ContactFormClient from "./contact-form-client";

export const metadata: Metadata = {
  title: "Contact Sketchmonk | Mission-Critical Product Engineering Company",
  description:
    "Have a project in mind? Contact Sketchmonk's friendly team in UAE and India to discuss AI automation, cybersecurity products, SaaS development, and custom design solutions.",
  alternates: {
    canonical: "/contact-us",
  },
  openGraph: {
    title: "Contact Sketchmonk | Get in Touch",
    description:
      "Have a project in mind? Contact Sketchmonk's friendly team in UAE and India to discuss custom software and AI systems.",
    url: `${siteUrl}/contact-us`,
    images: [shareImage],
  },
};

export default async function ContactUsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { service } = await searchParams;
  const initialServices = isContactService(service) ? [service] : [];

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${siteUrl}/contact-us#webpage`,
          url: `${siteUrl}/contact-us`,
          name: "Contact Sketchmonk",
          description: metadata.description,
        }}
      />
      <ContactFormClient initialServices={initialServices} />
    </PageShell>
  );
}
