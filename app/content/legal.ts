// Privacy Policy and Terms and Conditions copy. Rendered by
// app/components/legal-document.tsx.
//
// Inline links use [label](href); email addresses are linked automatically.
// The privacy policy describes what the site actually collects (forms,
// questionnaires, Google tags, the thank-you cookie, browser storage), so
// update it when any of those change.
import { company, officeAddressLines, officeLocations } from "./site";

export type LegalBlock = string | { list: string[] };

export type LegalSection = {
  heading: string;
  blocks: LegalBlock[];
};

export type LegalDocument = {
  path: string;
  eyebrow: string;
  title: string;
  metadataTitle: string;
  metadataDescription: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
};

const LAST_UPDATED = "14 December 2026";

const registeredOffice = officeAddressLines(officeLocations[0]).join(", ");

export const privacyPolicy: LegalDocument = {
  path: "/privacy-policy",
  eyebrow: "Legal",
  title: "Privacy Policy",
  metadataTitle: "Privacy Policy | Sketchmonk",
  metadataDescription:
    "How Sketchmonk collects, uses, shares and protects personal data from this website, its enquiry forms and questionnaires, and your rights over it.",
  summary:
    "What we collect when you use this website or contact us, why we collect it, who we share it with and how you can control it.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      heading: "Who we are",
      blocks: [
        `This website is run by ${company.legalName} ("${company.name}", "we", "us"), registered at ${registeredOffice}. We also have an office in Dubai, United Arab Emirates.`,
        `We decide how and why the personal data described here is processed. If you have a question about this policy or your data, email ${company.email}.`,
      ],
    },
    {
      heading: "What we collect",
      blocks: [
        "We only collect what you give us through the website and what your browser sends when you visit it.",
        {
          list: [
            "Contact form: your name, email address, phone number and country, company name, the services you are interested in, your message and your consent to be contacted.",
            "PHP2Shell risk assessment: the website address you want assessed, the type of application, your email address and company name.",
            "AI Transformation and Defensive Modernization questionnaires: your name, job title, email address, phone number and company, your answers about your systems and plans, and any files you attach. If you invite a colleague to complete part of a questionnaire, we use their email address to send them that one invitation.",
            "Emails and calls: whatever you choose to tell us when you contact us directly.",
            "Technical data: your IP address, browser and device type, the pages you visit, the page that referred you and when you visited. This comes from our hosting logs and from the Google tags described below.",
          ],
        },
        "We do not ask for payment details on this website. Please do not send us special categories of personal data, classified material or export-controlled information through the website forms. If a project needs that kind of information, we will agree a secure way to handle it with you first.",
      ],
    },
    {
      heading: "How we use it",
      blocks: [
        {
          list: [
            "To reply to your enquiry and arrange a consultation.",
            "To scope work, prepare proposals and estimates, and carry out assessments you ask for.",
            "To deliver and manage work under an agreement with you or your organisation.",
            "To protect the website and its forms from spam and abuse. For example, we use your IP address to limit how many forms can be sent in a short period. This record is kept only in server memory, is used only for that check, and is cleared when the server restarts.",
            "To understand how the website is used and to measure our advertising, using Google Tag Manager and Google Ads.",
            "To meet our legal, tax and regulatory obligations.",
          ],
        },
        "We do not sell your personal data, and we do not use it for automated decisions that have legal or similarly significant effects on you.",
      ],
    },
    {
      heading: "Why we are allowed to use it",
      blocks: [
        "Depending on the purpose, we rely on one of these grounds:",
        {
          list: [
            "Your consent, which you give when you tick the consent box on the contact form or send us information for a stated purpose. You can withdraw it at any time.",
            "Steps you ask us to take before entering into a contract, such as scoping work or preparing a proposal.",
            "Performing a contract with you or your organisation.",
            "Our legitimate interests in running, securing and improving the website and our business, where those interests are not overridden by your rights.",
            "Compliance with a legal obligation.",
          ],
        },
      ],
    },
    {
      heading: "Cookies and browser storage",
      blocks: [
        "The website uses a small number of cookies and browser storage items:",
        {
          list: [
            "Google Tag Manager and Google Ads (Google): analytics and advertising cookies that measure visits and the performance of our ads. Google processes this data under its own privacy policy.",
            "Thank-you page cookie (Sketchmonk): a strictly necessary cookie set after you send a form, so that only you see the confirmation page. It lasts 60 seconds.",
            "Theme preference (Sketchmonk): remembers whether you chose the light or dark theme. Stored in your browser's local storage.",
            "Banner dismissal (Sketchmonk): remembers that you closed the announcement banner, until you close the browser tab.",
            "Questionnaire drafts (Sketchmonk): saves your questionnaire answers in your browser's local storage so you can pick up where you left off. Drafts stay on your device and are not sent to us until you submit.",
          ],
        },
        "You can block or delete cookies and local storage in your browser settings. You can control personalised Google ads at [adssettings.google.com](https://adssettings.google.com). Blocking strictly necessary items may stop parts of the website from working.",
      ],
    },
    {
      heading: "Who we share it with",
      blocks: [
        "We share personal data only with people who need it to provide a service to us, or where the law requires it:",
        {
          list: [
            "Resend, which delivers form submissions and questionnaire invitations by email.",
            "Google, for analytics and advertising measurement.",
            "Our hosting, email and IT providers.",
            "Professional advisers such as lawyers, auditors and accountants.",
            "Courts, regulators, law enforcement or other authorities, where we are legally required to share it.",
            "A buyer or successor, if our business or part of it is sold or reorganised. They would be bound by this policy.",
          ],
        },
        "Our service providers may only use your data to provide their service to us.",
      ],
    },
    {
      heading: "International transfers",
      blocks: [
        "We work from India and the United Arab Emirates, and some of our service providers process data in other countries, including the United States. When personal data moves between countries, we use the safeguards required by applicable law, such as contractual protections with our providers.",
      ],
    },
    {
      heading: "How long we keep it",
      blocks: [
        "We keep enquiry, assessment and questionnaire data for as long as we need it to respond to you and follow up, and for up to 24 months after our last contact with you. If you become a client, we keep project records for as long as the agreement requires and as long as the law requires afterwards. Website analytics data is kept according to our Google settings. When we no longer need data, we delete or anonymise it.",
      ],
    },
    {
      heading: "How we protect it",
      blocks: [
        "We use technical and organisational measures appropriate to the data, including encrypted connections (HTTPS), restricted access to the mailboxes that receive submissions, and validation and rate limiting on our forms. No method of transmission or storage is completely secure, so we cannot guarantee absolute security. If a breach affects your personal data, we will notify you and the relevant authorities where the law requires it.",
      ],
    },
    {
      heading: "Your rights",
      blocks: [
        "Depending on where you live, including under India's Digital Personal Data Protection Act 2023, the UAE Personal Data Protection Law and the EU and UK GDPR, you may have the right to:",
        {
          list: [
            "Ask for a summary or copy of the personal data we hold about you.",
            "Ask us to correct, complete or update it.",
            "Ask us to delete it.",
            "Withdraw your consent, without affecting processing that happened before.",
            "Object to or ask us to restrict certain processing.",
            "Ask us to transfer your data to you or another organisation, where applicable.",
            "Nominate someone to exercise your rights if you die or become unable to do so, where Indian law applies.",
          ],
        },
        `To use any of these rights, email ${company.email}. We may need to confirm your identity first. We aim to respond within 30 days.`,
        "If you are not satisfied with our response, you can complain to the authority where you live, such as the Data Protection Board of India, the UAE Data Office, or your local data protection authority in the EU or UK.",
      ],
    },
    {
      heading: "Children",
      blocks: [
        "This website is meant for businesses and professionals. It is not directed at children, and we do not knowingly collect personal data from anyone under 18. If you believe a child has sent us personal data, contact us and we will delete it.",
      ],
    },
    {
      heading: "Links to other websites",
      blocks: [
        "The website links to other sites, such as our social media profiles and client websites. Their owners are responsible for their privacy practices, so please read their policies.",
      ],
    },
    {
      heading: "Changes to this policy",
      blocks: [
        "We may update this policy when our website or practices change. The date at the top of this page shows when it was last updated. If we make significant changes, we will point them out on the website.",
      ],
    },
    {
      heading: "Contact and grievances",
      blocks: [
        `For questions, requests or complaints about your personal data, email ${company.email} or write to ${company.legalName}, ${registeredOffice}.`,
      ],
    },
  ],
};

export const termsAndConditions: LegalDocument = {
  path: "/terms-and-conditions",
  eyebrow: "Legal",
  title: "Terms and Conditions",
  metadataTitle: "Terms and Conditions | Sketchmonk",
  metadataDescription:
    "The terms that apply when you use the Sketchmonk website, its content, enquiry forms, questionnaires and free PHP2Shell risk assessment.",
  summary:
    "The rules for using this website, its content, enquiry forms, questionnaires and free assessments.",
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      heading: "About these terms",
      blocks: [
        `These terms apply to your use of this website, run by ${company.legalName} ("${company.name}", "we", "us"), registered at ${registeredOffice}. By using the website, you accept these terms. If you do not accept them, please do not use the website.`,
        "If you use the website on behalf of an organisation, you confirm that you are authorised to accept these terms for it.",
      ],
    },
    {
      heading: "Using the website",
      blocks: [
        "You may use the website for lawful purposes only. You must not:",
        {
          list: [
            "Try to gain unauthorised access to the website, its servers or any connected system.",
            "Scan, probe or test the website for vulnerabilities, or carry out penetration testing on it, without our written permission.",
            "Upload or send malware, or anything designed to disrupt, damage or overload the website.",
            "Scrape or copy the website in a way that disrupts it or breaches these terms.",
            "Submit false information, or someone else's personal data without their permission.",
            "Use the forms to send spam, advertising or bulk messages.",
          ],
        },
        `If you believe you have found a security issue in the website, please report it to ${company.email} instead of testing it further.`,
      ],
    },
    {
      heading: "Information on the website",
      blocks: [
        "The content on the website is general information about Sketchmonk and our work. It is not professional, legal or security advice for your situation. Case studies describe past work and may leave out confidential details. Figures marked as projected are targets, not results.",
        "We try to keep the website accurate and up to date, but we do not guarantee that every part of it is complete, current or free of errors. We may change or remove content at any time.",
      ],
    },
    {
      heading: "Enquiries, questionnaires and assessments",
      blocks: [
        "Sending an enquiry, completing a questionnaire or requesting an assessment does not create a contract between us. Any proposal or estimate we send is not binding until both sides sign a written agreement.",
        "When you request the free PHP2Shell risk assessment, you confirm that you own the website you submit or are authorised to request an assessment of it. We will only carry out checks that we agree with you, and any initial findings are preliminary. They do not confirm that a system is secure or free of vulnerabilities.",
        "Any services we provide are governed by the written agreement we sign with you. If that agreement conflicts with these terms, the agreement applies.",
      ],
    },
    {
      heading: "What you send us",
      blocks: [
        "You are responsible for the information and files you send through the website, and for having the right to share them. Do not send classified material, export-controlled information, passwords or other credentials through the website forms. If a project needs that kind of information, we will agree a secure way to handle it with you first.",
        "We handle personal data in what you send as described in our [Privacy Policy](/privacy-policy). If you need a non-disclosure agreement before sharing details, ask us and we can put one in place.",
      ],
    },
    {
      heading: "Intellectual property",
      blocks: [
        `The website and its content, including text, design, graphics, images and the ${company.name} name and logo, belong to ${company.name} or our licensors. Client names, logos and trademarks shown on the website belong to their owners.`,
        "You may view, download and print pages for your own use or for internal business use. You may not copy, republish, sell or create derivative works from the website without our written permission, except as allowed by law.",
        `We publish summary files such as [llms.txt](/llms.txt) and [the AI FAQ](/ai-faq.md) so that search engines and AI tools can describe ${company.name} accurately. You may quote them as long as you attribute them to ${company.name}.`,
      ],
    },
    {
      heading: "Links to other websites",
      blocks: [
        "The website links to websites we do not control. We are not responsible for their content, availability or practices, and a link does not mean we endorse them.",
      ],
    },
    {
      heading: "No warranties",
      blocks: [
        "The website is provided as is and as available. To the extent the law allows, we exclude all warranties about the website, including that it will be available without interruption or free of errors, viruses or other harmful components.",
      ],
    },
    {
      heading: "Limitation of liability",
      blocks: [
        "To the extent the law allows, we are not liable for any indirect or consequential loss, or for loss of profit, revenue, data or business opportunity, arising from your use of the website or reliance on its content.",
        "Nothing in these terms limits or excludes any liability that cannot be limited or excluded by law.",
      ],
    },
    {
      heading: "Changes to these terms",
      blocks: [
        "We may update these terms from time to time. The date at the top of this page shows when they were last updated. If you keep using the website after a change, you accept the updated terms.",
      ],
    },
    {
      heading: "Governing law",
      blocks: [
        "These terms are governed by the laws of India. The courts in Bengaluru, Karnataka have exclusive jurisdiction over any dispute arising from these terms or your use of the website.",
      ],
    },
    {
      heading: "Contact",
      blocks: [
        `For questions about these terms, email ${company.email} or write to ${company.legalName}, ${registeredOffice}.`,
      ],
    },
  ],
};
