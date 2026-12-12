// Content and validation for the Defensive Modernisation Sprint
// questionnaire. Shared by the stepper (client) and its server action so both
// read the same questions and validate submissions with the same rules.
//
// The building blocks (question kinds, answer keys, email check, attachment
// rules) come from the AI transformation questionnaire, so both forms behave
// the same and reuse its UI components.

import {
  MAX_LENGTHS,
  NOT_SURE,
  OTHER_OPTION,
  fieldKey,
  followUpKey,
  isEmail,
  otherKey,
  type Answers,
  type Question as BaseQuestion,
} from "../aitransformationqa/questions";

export {
  ATTACHMENTS,
  MAX_LENGTHS,
  NOT_SURE,
  OTHER_OPTION,
  fieldKey,
  followUpKey,
  formatAnswer,
  hasAllowedExtension,
  otherKey,
  questionMeta,
  type Answers,
} from "../aitransformationqa/questions";

export type Question = BaseQuestion & {
  // Q15: the always-on field takes a longer written answer
  field?: { label: string; placeholder: string; multiline?: boolean };
  // Q24: options that mean "call us now", shown with the phone numbers
  urgentWhen?: readonly string[];
};

export type Step = {
  id: string;
  // Section letter, for "What we will ask about"
  letter?: string;
  title: string;
  railMeta: string;
  eyebrow: string;
  description: string;
  callout?: string;
  questions: Question[];
};

export const QUESTION_COUNT = 28;
export const DURATION = "about 20 minutes";

export const COMPROMISE_ANSWERS = ["Yes, confirmed", "Suspected"] as const;

export const STEPS: Step[] = [
  {
    id: "details",
    title: "Your details",
    railMeta: "Who you are",
    eyebrow: "Technical screening questionnaire",
    description: "",
    questions: [],
  },
  {
    id: "drivers",
    letter: "A",
    title: "Drivers & Scope",
    railMeta: "Section A · Q1–5",
    eyebrow: "Section A · Questions 1–5",
    description: "Why now, which systems, and what a good outcome looks like.",
    questions: [
      {
        id: "q1",
        number: 1,
        kind: "multi",
        title: "What’s prompting this engagement?",
        columns: 2,
        other: "full",
        options: [
          "A recent security advisory (e.g. PHP2Shell)",
          "Pentest, scan or audit findings",
          "End-of-life or unsupported components",
          "Compliance or customer security requirement",
          "Suspected compromise or incident",
          "Groundwork for a larger modernisation",
        ],
      },
      {
        id: "q2",
        number: 2,
        kind: "textarea",
        title: "Which applications and systems are in scope?",
        helper:
          "One line each: name, what it does, and its stack, e.g. ‘Customer portal: PHP 7.4 / Laravel 6’, ‘Order API: Java 8 / Spring 4’, ‘Back office: .NET Framework 4.6’.",
        placeholder: "One system per line: name, what it does, stack",
      },
      {
        id: "q3",
        number: 3,
        kind: "single",
        title: "How business-critical are these systems?",
        columns: 2,
        options: [
          "Customer-facing, must run 24/7",
          "Critical during business hours",
          "Internal; short outages are tolerable",
          NOT_SURE,
        ],
      },
      {
        id: "q4",
        number: 4,
        kind: "multi",
        title: "What would make this sprint a success?",
        columns: 2,
        other: "full",
        options: [
          "Known CVEs closed",
          "Runtimes and frameworks on supported versions",
          "Smaller internet-facing attack surface",
          "Pass an upcoming audit or assessment",
          "A roadmap for longer-term modernisation",
          "A better patching and deployment process",
        ],
      },
      {
        id: "q5",
        number: 5,
        kind: "segment",
        title: "Is there a deadline driving this work?",
        options: ["Within 2 weeks", "Within a month", "This quarter", "No fixed date", NOT_SURE],
        field: {
          label: "What is the deadline tied to?",
          placeholder: "e.g. an audit date, a customer contract, a board review",
        },
      },
    ],
  },
  {
    id: "stack",
    letter: "B",
    title: "Stack & Runtimes",
    railMeta: "Section B · Q6–11",
    eyebrow: "Section B · Questions 6–11",
    description: "What is actually running, and how far behind supported versions it is.",
    questions: [
      {
        id: "q6",
        number: 6,
        kind: "textarea",
        title: "Which languages and runtimes are in use, with versions?",
        helper: "e.g. PHP 7.4, Java 8, .NET Framework 4.8, Node.js 14, Python 2.7, Ruby 2.6.",
        placeholder: "Language or runtime, then version",
      },
      {
        id: "q7",
        number: 7,
        kind: "textarea",
        title: "Which frameworks, CMSs or major libraries, with versions?",
        helper:
          "e.g. Laravel 5.8, Spring 4, ASP.NET MVC 5, AngularJS 1.x, WordPress, Drupal 7, Magento 1.",
        placeholder: "Framework or library, then version",
      },
      {
        id: "q8",
        number: 8,
        kind: "multi",
        title: "Which databases and middleware do they depend on?",
        columns: 4,
        other: "full",
        options: [
          "MySQL / MariaDB",
          "PostgreSQL",
          "SQL Server",
          "Oracle",
          "MongoDB",
          "Redis / Memcached",
          "Message queue",
          "Elasticsearch",
        ],
      },
      {
        id: "q9",
        number: 9,
        kind: "multi",
        title: "Which web or application servers run them?",
        columns: 3,
        other: "full",
        options: [
          "Apache (mod_php)",
          "Nginx + PHP-FPM",
          "IIS",
          "Tomcat / JBoss / WebLogic",
          "Node.js server",
          NOT_SURE,
        ],
      },
      {
        id: "q10",
        number: 10,
        kind: "multi",
        title: "Which operating systems do the servers run?",
        columns: 3,
        options: [
          "Ubuntu / Debian",
          "RHEL / CentOS / Rocky",
          "Windows Server",
          "Container images",
          "Managed platform (PaaS)",
          NOT_SURE,
        ],
        field: {
          label: "Anything past end-of-life?",
          placeholder: "e.g. CentOS 7, Windows Server 2012, Ubuntu 18.04",
        },
      },
      {
        id: "q11",
        number: 11,
        kind: "single",
        title: "How actively is the codebase developed today?",
        columns: 2,
        options: [
          "Active development",
          "Maintenance and bug fixes only",
          "Frozen: no changes in 12+ months",
          NOT_SURE,
        ],
      },
    ],
  },
  {
    id: "exposure",
    letter: "C",
    title: "Exposure & Attack Surface",
    railMeta: "Section C · Q12–16",
    eyebrow: "Section C · Questions 12–16",
    description: "What attackers can reach, and what you already know about it.",
    callout: "This section matters most for the estimate.",
    questions: [
      {
        id: "q12",
        number: 12,
        kind: "multi",
        title: "Which parts are reachable from the internet?",
        columns: 4,
        other: "full",
        options: [
          "Public website",
          "Customer portal / web app",
          "Public APIs",
          "Admin panels",
          "File upload endpoints",
          "Remote access / VPN",
          "SOAP / XML services",
          NOT_SURE,
        ],
      },
      {
        id: "q13",
        number: 13,
        kind: "single",
        title: "What sits in front of your applications?",
        columns: 2,
        options: [
          "WAF / CDN (Cloudflare, Akamai, AWS WAF…)",
          "Reverse proxy or load balancer only",
          "Nothing: served directly",
          NOT_SURE,
        ],
      },
      {
        id: "q14",
        number: 14,
        kind: "single",
        title: "How do you track third-party dependencies and their vulnerabilities?",
        columns: 2,
        options: [
          "Automated scanning (Dependabot, Snyk, Trivy…)",
          "Occasional manual review",
          "Not tracked",
          NOT_SURE,
        ],
      },
      {
        id: "q15",
        number: 15,
        kind: "multi",
        title: "What security findings do you already have?",
        columns: 3,
        options: [
          "Pentest report",
          "Vulnerability scan results",
          "Audit or compliance findings",
          "Bug bounty / researcher report",
          "None yet",
        ],
        field: {
          label: "Briefly, what were the most serious findings?",
          placeholder: "e.g. outdated framework with known RCE, exposed admin panel",
          multiline: true,
        },
      },
      {
        id: "q16",
        number: 16,
        kind: "single",
        title: "Have you checked your systems against recent advisories?",
        helper:
          "e.g. PHP2Shell (CVE-2026-109618 / 109619), Apache Axis (CVE-2026-90436), SharePoint (CVE-2026-58644).",
        columns: 4,
        options: ["Yes, affected", "Checked, not affected", "Not checked yet", NOT_SURE],
        followUp: {
          when: "Yes, affected",
          label: "If affected, which systems?",
          placeholder: "Which systems, and which advisories?",
        },
      },
    ],
  },
  {
    id: "change",
    letter: "D",
    title: "Change Safety & Continuity",
    railMeta: "Section D · Q17–21",
    eyebrow: "Section D · Questions 17–21",
    description: "How safely we can change things without disrupting operations.",
    questions: [
      {
        id: "q17",
        number: 17,
        kind: "single",
        title: "Do you have access to the source code, and a team that can change it?",
        columns: 2,
        options: [
          "Yes: source code and an active dev team (in-house or vendor)",
          "Source code available, but no active team",
          "No: the system is vendor-controlled / closed",
          NOT_SURE,
        ],
      },
      {
        id: "q18",
        number: 18,
        kind: "single",
        title: "Do you have non-production environments we can test against?",
        columns: 2,
        options: [
          "Yes: staging with realistic test data",
          "Staging exists, but limited data or access",
          "Production only",
          NOT_SURE,
        ],
      },
      {
        id: "q19",
        number: 19,
        kind: "single",
        title: "How much automated test coverage exists?",
        columns: 2,
        options: [
          "Good unit and integration coverage",
          "Some tests, gaps in critical paths",
          "Manual testing only",
          NOT_SURE,
        ],
      },
      {
        id: "q20",
        number: 20,
        kind: "single",
        title: "How do changes reach production today?",
        columns: 2,
        options: [
          "CI/CD pipeline",
          "Scripted, but run by hand",
          "Manual (FTP, RDP, copying files)",
          "A vendor deploys for us",
        ],
      },
      {
        id: "q21",
        number: 21,
        kind: "single",
        title: "What downtime is acceptable while we upgrade?",
        columns: 2,
        options: [
          "None: must stay up throughout",
          "Short, scheduled windows",
          "Longer windows (e.g. weekends)",
          NOT_SURE,
        ],
        field: {
          label: "Preferred maintenance window",
          placeholder: "Day, time and time zone, e.g. Sunday 02:00–06:00 IST",
        },
      },
    ],
  },
  {
    id: "security",
    letter: "E",
    title: "Security & Compliance",
    railMeta: "Section E · Q22–25",
    eyebrow: "Section E · Questions 22–25",
    description: "Constraints on data and access, and anything that needs urgent attention.",
    questions: [
      {
        id: "q22",
        number: 22,
        kind: "multi",
        title: "Which regulations or standards apply to you?",
        columns: 4,
        other: "full",
        options: [
          "GDPR",
          "India DPDP Act",
          "UAE PDPL",
          "PCI-DSS",
          "HIPAA",
          "SOC 2",
          "ISO 27001",
          NOT_SURE,
        ],
      },
      {
        id: "q23",
        number: 23,
        kind: "multi",
        title: "What sensitive data do these systems hold?",
        columns: 3,
        options: [
          "Personal data (PII)",
          "Financial / payment data",
          "Health records",
          "Credentials / secrets",
          "Confidential IP",
          NOT_SURE,
        ],
      },
      {
        id: "q24",
        number: 24,
        kind: "single",
        title: "Is there any sign of compromise right now?",
        helper:
          "If yes or suspected, tell your Sketchmonk contact straight away. We start with incident response before remediation.",
        columns: 4,
        options: [...COMPROMISE_ANSWERS, "No signs", NOT_SURE],
        urgentWhen: COMPROMISE_ANSWERS,
      },
      {
        id: "q25",
        number: 25,
        kind: "multi",
        title: "What logging and monitoring is in place?",
        columns: 3,
        options: [
          "Centralised logs / SIEM",
          "Uptime / APM monitoring",
          "EDR / intrusion detection",
          "Server logs only",
          "None",
          NOT_SURE,
        ],
      },
    ],
  },
  {
    id: "hosting",
    letter: "F",
    title: "Hosting & Ownership",
    railMeta: "Section F · Q26–28",
    eyebrow: "Section F · Questions 26–28",
    description: "Where things run, and who looks after them once the sprint ends.",
    questions: [
      {
        id: "q26",
        number: 26,
        kind: "multi",
        title: "Where are these systems hosted?",
        columns: 3,
        options: [
          "AWS",
          "Microsoft Azure",
          "Google Cloud",
          "On-premise data centre",
          "VPS / shared hosting",
          "Vendor-hosted",
        ],
      },
      {
        id: "q27",
        number: 27,
        kind: "single",
        title: "How should fixes be applied?",
        columns: 2,
        options: [
          "Sketchmonk gets access and applies changes",
          "Sketchmonk prepares changes; our team applies them",
          "A third-party vendor must apply changes",
          "Not decided yet",
        ],
      },
      {
        id: "q28",
        number: 28,
        kind: "single",
        title: "Who will maintain these systems after the sprint?",
        columns: 2,
        options: [
          "Our in-house team",
          "Sketchmonk (ongoing support)",
          "Shared between both",
          "Not decided yet",
        ],
      },
    ],
  },
  {
    id: "material",
    title: "Supporting material & notes",
    railMeta: "Material · files · notes",
    eyebrow: "Final step",
    description:
      "Tick anything you can share alongside this form. It saves time on the discovery call and sharpens the estimate.",
    questions: [
      {
        id: "share",
        kind: "multi",
        title: "What can you share?",
        columns: 2,
        options: [
          "Architecture or hosting diagram",
          "Dependency manifests (composer.lock, pom.xml, package-lock.json…)",
          "Recent pentest or vulnerability scan reports",
          "Server and OS inventory",
          "Deployment or runbook documentation",
          "Security policies or audit requirements",
        ],
      },
      {
        id: "files",
        kind: "files",
        title: "Attach files",
        helper:
          "Diagrams, dependency manifests, scan reports or inventories: anything you ticked above. Remove passwords, keys and other secrets first.",
      },
      {
        id: "notes",
        kind: "textarea",
        title: "Anything else we should know?",
        helper:
          "Known pain points, past incidents, previous upgrade attempts, deadlines, or constraints not covered above.",
        placeholder: "Type your answer; bullet points are fine",
      },
    ],
  },
];

// "What we will ask about" on step 01
export const SECTIONS = STEPS.filter((step) => step.letter).map((step) => {
  const numbers = step.questions.flatMap((question) => question.number ?? []);
  return {
    letter: step.letter as string,
    title: step.title,
    range: `Questions ${Math.min(...numbers)}–${Math.max(...numbers)}`,
  };
});

export const allQuestions = () => STEPS.flatMap((step) => step.questions);

// ---------------------------------------------------------------------------
// Respondent details (step 01)

export type Details = {
  companyName: string;
  industry: string;
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  technicalContact: string;
  date: string;
};

export const EMPTY_DETAILS: Details = {
  companyName: "",
  industry: "",
  fullName: "",
  jobTitle: "",
  email: "",
  phone: "",
  technicalContact: "",
  date: "",
};

export type DetailsErrors = Partial<Record<keyof Details, string>>;

// Errors are added in the order the fields appear on screen, so the first
// key is the first invalid field.
export function validateDetails(details: Details): DetailsErrors {
  const errors: DetailsErrors = {};

  if (!details.companyName.trim()) {
    errors.companyName = "Enter your company name";
  } else if (details.companyName.length > MAX_LENGTHS.short) {
    errors.companyName = "Keep the company name under 160 characters";
  }

  if (details.industry.length > MAX_LENGTHS.short) {
    errors.industry = "Keep the industry under 160 characters";
  }

  if (!details.fullName.trim()) {
    errors.fullName = "Enter your full name";
  } else if (details.fullName.length > MAX_LENGTHS.short) {
    errors.fullName = "Keep your name under 160 characters";
  }

  if (details.jobTitle.length > MAX_LENGTHS.short) {
    errors.jobTitle = "Keep your role under 160 characters";
  }

  if (!details.email.trim()) {
    errors.email = "Enter your work email";
  } else if (!isEmail(details.email.trim())) {
    errors.email = "Enter a full work email, e.g. name@company.com";
  }

  if (details.phone && (!/^[+()\d\s-]{6,}$/.test(details.phone) || details.phone.length > MAX_LENGTHS.phone)) {
    errors.phone = "Enter a valid phone number";
  }

  if (details.technicalContact.length > MAX_LENGTHS.short) {
    errors.technicalContact = "Keep the technical contact under 160 characters";
  }

  return errors;
}

// ---------------------------------------------------------------------------
// Answers

export function isCompromise(answers: Answers) {
  return (COMPROMISE_ANSWERS as readonly unknown[]).includes(answers.q24);
}

// Keeps only answers to known questions with allowed values, so the server
// never mails anything the form couldn't have produced.
export function sanitizeAnswers(input: unknown): Answers {
  const raw = (input ?? {}) as Record<string, unknown>;
  const clean: Answers = {};
  const text = (value: unknown, max: number = MAX_LENGTHS.answer) =>
    typeof value === "string" ? value.slice(0, max) : "";

  for (const question of allQuestions()) {
    if (question.kind === "files") continue;
    const value = raw[question.id];

    if (question.kind === "textarea") {
      if (text(value).trim()) clean[question.id] = text(value);
    } else if (question.kind === "multi") {
      const allowed = new Set<string>([
        ...(question.options ?? []),
        ...(question.other ? [OTHER_OPTION] : []),
      ]);
      const picked = Array.isArray(value)
        ? value.filter((choice): choice is string => typeof choice === "string" && allowed.has(choice))
        : [];
      if (picked.length) clean[question.id] = [...new Set(picked)];
      if (picked.includes(OTHER_OPTION) && text(raw[otherKey(question.id)]).trim()) {
        clean[otherKey(question.id)] = text(raw[otherKey(question.id)]);
      }
    } else if (typeof value === "string" && question.options?.includes(value)) {
      clean[question.id] = value;
    }

    if (question.followUp && clean[question.id] === question.followUp.when) {
      const detail = text(raw[followUpKey(question.id)]);
      if (detail.trim()) clean[followUpKey(question.id)] = detail;
    }

    if (question.field) {
      const max = question.field.multiline ? MAX_LENGTHS.answer : MAX_LENGTHS.short;
      const field = text(raw[fieldKey(question.id)], max);
      if (field.trim()) clean[fieldKey(question.id)] = field;
    }
  }

  return clean;
}
