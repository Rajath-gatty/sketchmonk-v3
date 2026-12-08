import { PageShell, JsonLd } from "../components/page-sections";
import { pageMetadata } from "../content/metadata";
import { breadcrumbSchema, officeSchema } from "../content/schema";
import { officeLocations, siteUrl } from "../content/site";
import { isContactService } from "../components/contact-form-fields";
import ContactFormClient from "./contact-form-client";

export const metadata = pageMetadata({
  path: "/contact-us",
  title: "Contact Sketchmonk | Mission-Critical Product Engineering",
  description:
    "Have a project in mind? Talk to Sketchmonk's team in India and the UAE about AI automation, cyber security products, SaaS or custom software development.",
  ogTitle: "Contact Sketchmonk | Get in Touch",
  ogDescription:
    "Have a project in mind? Contact Sketchmonk's friendly team in UAE and India to discuss custom software and AI systems.",
});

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
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact-us" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": officeLocations.map(officeSchema),
        }}
      />
      <ContactFormClient initialServices={initialServices} />
    </PageShell>
  );
}
