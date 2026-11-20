// Content and validation for the AI transformation questionnaire. Shared by
// the stepper (client) and its server action so both read the same questions
// and validate submissions with the same rules.

export const ROLES = ["business", "technical"] as const;
export type Role = (typeof ROLES)[number];

export function isRole(value: unknown): value is Role {
  return ROLES.includes(value as Role);
}

export type QuestionKind = "multi" | "single" | "segment" | "textarea" | "files";

export type Question = {
  id: string;
  number?: number;
  kind: QuestionKind;
  title: string;
  helper?: string;
  options?: readonly string[];
  // Grid columns for option tiles at full width
  columns?: 1 | 2 | 3 | 4;
  // Multi-select questions with a free-text "Other:" tile, and how many
  // columns that tile spans in the grid
  other?: "full" | 2 | 1;
  placeholder?: string;
  // Q17: a written follow-up shown when a given option is picked
  followUp?: { when: string; label: string; placeholder: string };
  // Q25: a text field that always sits under the options
  field?: { label: string; placeholder: string };
};

export type Step = {
  id: string;
  title: string;
  railMeta: string;
  eyebrow: string;
  description: string;
  callout?: string;
  questions: Question[];
};

export type PathContent = {
  role: Role;
  label: string;
  tag: string;
  railHead: string;
  railMeta: string;
  questionCount: number;
  railNote: { title: string; body: string };
  startLabel: string;
  steps: Step[];
  invite: { title: string; body: string; answerYourself: string };
  submitted: { eyebrow: string; description: string };
};

export const OTHER_OPTION = "Other";
export const NOT_SURE = "Not sure";

// Answer keys for the extra inputs some questions carry
export const otherKey = (id: string) => `${id}.other`;
export const followUpKey = (id: string) => `${id}.detail`;
export const fieldKey = (id: string) => `${id}.field`;

export function questionMeta(question: Question) {
  const kind =
    question.kind === "multi"
      ? "Select all that apply"
      : question.kind === "textarea"
        ? "Written answer"
        : question.kind === "files"
          ? "Optional · Upload"
          : "Choose one";

  return question.number
    ? `Q${String(question.number).padStart(2, "0")} · ${kind}`
    : kind;
}

// Shown on the final step of both paths
const shareQuestion: Question = {
  id: "share",
  kind: "multi",
  title: "What can you share?",
  columns: 2,
  options: [
    "Architecture or system landscape diagram",
    "API documentation or OpenAPI / Swagger specs",
    "Process documents / SOPs for the target workflows",
    "Screenshots or screen recordings of key workflows",
    "IT security or AI usage policies",
    "Sample (anonymised) data or reports",
  ],
};

const filesQuestion: Question = {
  id: "files",
  kind: "files",
  title: "Attach files",
  helper:
    "Diagrams, API specs, SOPs, screenshots, policies or sample data — anything you ticked above.",
};

const notesQuestion: Question = {
  id: "notes",
  kind: "textarea",
  title: "Anything else we should know?",
  helper:
    "Known pain points, previous automation or AI attempts, deadlines, or constraints not covered above.",
  placeholder: "Type your answer — bullet points are fine",
};

const DETAILS_STEP: Step = {
  id: "details",
  title: "Your details & role",
  railMeta: "Who you are",
  eyebrow: "Stage 1 screening · 29 questions · about 20 minutes",
  description: "",
  questions: [],
};

export const PATHS: Record<Role, PathContent> = {
  business: {
    role: "business",
    label: "Business owner",
    tag: "Business",
    railHead: "Business owner path",
    railMeta: "10 questions · about 7 minutes",
    questionCount: 10,
    railNote: {
      title: "Only your questions",
      body: "Systems, APIs and data questions go to your technical lead — invite them at the end, or answer that part yourself.",
    },
    startLabel: "Start Goals & Scope",
    invite: {
      title: "Invite your technical lead",
      body: "They get a link to their questions only — 19 questions, about 13 minutes. You’ll see their progress, and Sketchmonk receives one combined brief.",
      answerYourself: "Or answer the technical part yourself",
    },
    submitted: {
      eyebrow: "Submitted · Business owner part",
      description:
        "We have your business answers. Sketchmonk reviews the full brief once your technical lead finishes their part — we’ll let you know.",
    },
    steps: [
      DETAILS_STEP,
      {
        id: "goals",
        title: "Goals & Scope",
        railMeta: "Section A · Q1–6",
        eyebrow: "Section A · Questions 1–6",
        description: "What you want AI agents to do, for whom, and at what scale.",
        questions: [
          {
            id: "q1",
            number: 1,
            kind: "multi",
            title: "What are you hoping to achieve by making your systems agentic?",
            columns: 2,
            other: "full",
            options: [
              "Automate repetitive, multi-step tasks",
              "Natural-language access to data and reports",
              "Decision support / recommendations",
              "Customer-facing assistant",
              "Orchestrate workflows across several systems",
              "Reduce operational cost or turnaround time",
            ],
          },
          {
            id: "q2",
            number: 2,
            kind: "textarea",
            title: "Describe the 2–3 workflows you would like agents to handle first.",
            helper:
              "For each: what triggers it, which systems are touched, who does it today, and roughly how often it happens.",
            placeholder:
              "Workflow 1 — trigger, systems touched, who does it today, how often…",
          },
          {
            id: "q3",
            number: 3,
            kind: "multi",
            title: "Who will interact with the agents?",
            columns: 2,
            options: [
              "Internal employees",
              "Customers / end users",
              "Partners, vendors or suppliers",
              "Other systems (no human in the loop)",
            ],
          },
          {
            id: "q4",
            number: 4,
            kind: "multi",
            title: "Where should users interact with the agents?",
            columns: 3,
            other: 2,
            options: [
              "Inside our existing app",
              "Microsoft Teams / Slack",
              "Web chat widget",
              "Email",
              "WhatsApp / SMS",
              "Voice / phone",
              "API only (headless)",
            ],
          },
          {
            id: "q5",
            number: 5,
            kind: "segment",
            title: "How many users are expected to use the agentic features?",
            options: ["Under 50", "50–500", "500–5,000", "5,000+", NOT_SURE],
          },
          {
            id: "q6",
            number: 6,
            kind: "segment",
            title: "Roughly how many agent tasks or requests do you expect per day?",
            options: ["Under 100", "100–1,000", "1,000–10,000", "10,000+", NOT_SURE],
          },
        ],
      },
      {
        id: "risk",
        title: "Risk & control",
        railMeta: "Q21, Q22, Q24",
        eyebrow: "Section E · Questions 21, 22 and 24",
        description:
          "What data agents will touch, which rules apply, and how much they may do on their own.",
        questions: [
          {
            id: "q21",
            number: 21,
            kind: "multi",
            title: "What types of sensitive data will agents handle?",
            columns: 3,
            options: [
              "Personal data (PII)",
              "Financial / payment data",
              "Health records",
              "Confidential IP / trade secrets",
              "None of these",
              NOT_SURE,
            ],
          },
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
              "HIPAA",
              "PCI-DSS",
              "SOC 2",
              "ISO 27001",
              "None",
              NOT_SURE,
            ],
          },
          {
            id: "q24",
            number: 24,
            kind: "single",
            title: "How much autonomy should agents have?",
            columns: 2,
            options: [
              "Read-only – answer questions and summarise, no changes to systems",
              "Suggest actions – a person approves every change",
              "Act on low-risk tasks automatically; ask for approval on high-risk ones",
              "Fully autonomous within defined limits",
            ],
          },
        ],
      },
      {
        id: "ownership",
        title: "Ownership & hand-off",
        railMeta: "Q29 · files · invite",
        eyebrow: "Final step · Question 29, files and hand-off",
        description:
          "Who will run the solution, anything you can share, and who answers the technical part.",
        questions: [
          {
            id: "q29",
            number: 29,
            kind: "single",
            title: "Who will own and maintain the solution after launch?",
            columns: 2,
            options: [
              "Our in-house team",
              "Sketchmonk (ongoing support)",
              "Shared between both",
              "Not decided yet",
            ],
          },
          shareQuestion,
          filesQuestion,
          notesQuestion,
        ],
      },
    ],
  },
  technical: {
    role: "technical",
    label: "Technical lead",
    tag: "Technical",
    railHead: "Technical lead path",
    railMeta: "19 questions · about 13 minutes",
    questionCount: 19,
    railNote: {
      title: "Only your questions",
      body: "Goals, compliance and ownership are answered by the business owner. “Not sure” is a perfectly good answer.",
    },
    startLabel: "Start Systems",
    invite: {
      title: "Invite your business owner",
      body: "They get a link to their questions only — 10 questions, about 7 minutes. You’ll see their progress, and Sketchmonk receives one combined brief.",
      answerYourself: "Or answer the business part yourself",
    },
    submitted: {
      eyebrow: "Submitted · Technical lead part",
      description:
        "We have your technical answers. Sketchmonk reviews the full brief once your business owner finishes their part — we’ll let you know.",
    },
    steps: [
      DETAILS_STEP,
      {
        id: "landscape",
        title: "Current System Landscape",
        railMeta: "Section B · Q7–11",
        eyebrow: "Section B · Questions 7–11",
        description: "The applications the agents will need to work with.",
        questions: [
          {
            id: "q7",
            number: 7,
            kind: "textarea",
            title: "List the systems in scope, with a one-line purpose for each.",
            helper:
              "e.g. ‘Custom order-management portal’, ‘SAP S/4HANA – finance’, ‘Salesforce – sales CRM’, ‘Legacy inventory desktop app’.",
            placeholder: "One system per line — name, then its purpose",
          },
          {
            id: "q8",
            number: 8,
            kind: "single",
            title: "How was your main application built?",
            columns: 2,
            options: [
              "Custom-built (in-house or by a vendor)",
              "Off-the-shelf product (SAP, Oracle, Dynamics…)",
              "SaaS platform we subscribe to",
              "A mix of the above",
            ],
          },
          {
            id: "q9",
            number: 9,
            kind: "textarea",
            title: "What is the primary technology stack?",
            helper:
              "Languages, frameworks and databases, e.g. Java/Spring + Oracle, .NET + SQL Server, Node.js + PostgreSQL, PHP + MySQL.",
            placeholder: "e.g. .NET 8 + SQL Server, React front end",
          },
          {
            id: "q10",
            number: 10,
            kind: "multi",
            title: "Where are these systems hosted?",
            columns: 3,
            options: [
              "AWS",
              "Microsoft Azure",
              "Google Cloud",
              "On-premise data centre",
              "Private / other cloud",
              "Vendor-hosted SaaS",
            ],
          },
          {
            id: "q11",
            number: 11,
            kind: "single",
            title: "Do you have access to the source code, and a team that can change it?",
            columns: 2,
            options: [
              "Yes – source code and an active dev team (in-house or vendor)",
              "Source code available, but no active team",
              "No – the system is vendor-controlled / closed",
              NOT_SURE,
            ],
          },
        ],
      },
      {
        id: "integration",
        title: "Integration Interfaces",
        railMeta: "Section C · Q12–17",
        eyebrow: "Section C · Questions 12–17",
        description: "How agents can read from and act on your systems.",
        callout: "This section matters most for the estimate.",
        questions: [
          {
            id: "q12",
            number: 12,
            kind: "multi",
            title: "Which interfaces do your systems expose today?",
            columns: 3,
            other: 2,
            options: [
              "REST API",
              "GraphQL",
              "SOAP / XML services",
              "gRPC",
              "Webhooks / events",
              "Message queue (Kafka, RabbitMQ, SQS…)",
              "Direct database access",
              "File import/export (CSV, SFTP)",
              "SDK / CLI",
              "None – UI only",
            ],
          },
          {
            id: "q13",
            number: 13,
            kind: "single",
            title: "What API documentation is available?",
            columns: 2,
            options: [
              "OpenAPI / Swagger or similar spec",
              "Written documentation (wiki, PDF, portal)",
              "Partial or outdated documentation",
              "No documentation",
            ],
          },
          {
            id: "q14",
            number: 14,
            kind: "segment",
            title:
              "Roughly what share of the actions users perform in the UI can also be done through an API?",
            options: ["Over 80%", "50–80%", "20–50%", "Under 20%", NOT_SURE],
          },
          {
            id: "q15",
            number: 15,
            kind: "multi",
            title: "How do your APIs authenticate callers?",
            columns: 4,
            other: "full",
            options: [
              "OAuth 2.0 / OpenID Connect",
              "API keys",
              "JWT tokens",
              "Basic auth",
              "SAML SSO",
              "Mutual TLS (certificates)",
              "Session / cookie only",
              NOT_SURE,
            ],
          },
          {
            id: "q16",
            number: 16,
            kind: "textarea",
            title:
              "Are there rate limits, licence terms or vendor restrictions on automated or third-party access?",
            helper:
              "e.g. API call quotas, per-user licensing that would apply to an agent, vendor approval needed for integrations.",
            placeholder: "Describe any quotas, licensing or approvals that apply",
          },
          {
            id: "q17",
            number: 17,
            kind: "single",
            title: "Do any of the target workflows depend on systems with no API at all?",
            helper:
              "e.g. legacy desktop apps, mainframe / green-screen terminals, third-party web portals, spreadsheets passed by email.",
            columns: 3,
            options: ["Yes", "No", NOT_SURE],
            followUp: {
              when: "Yes",
              label: "If yes, which systems and steps?",
              placeholder: "Which systems, and which steps of the workflow depend on them?",
            },
          },
        ],
      },
      {
        id: "data",
        title: "Data & Knowledge",
        railMeta: "Section D · Q18–20",
        eyebrow: "Section D · Questions 18–20",
        description:
          "The information agents need in order to answer questions and make decisions.",
        questions: [
          {
            id: "q18",
            number: 18,
            kind: "multi",
            title: "Where does the data and knowledge the agents need live?",
            columns: 2,
            other: 1,
            options: [
              "Relational databases (SQL)",
              "NoSQL databases",
              "Data warehouse / data lake",
              "Documents (PDF, Word, Excel) on file shares, SharePoint or Drive",
              "Email inboxes",
              "Wikis / knowledge bases (Confluence, Notion…)",
              "Ticketing / helpdesk tools",
            ],
          },
          {
            id: "q19",
            number: 19,
            kind: "segment",
            title:
              "Approximately how many documents or knowledge articles should agents be able to search?",
            options: ["Under 1,000", "1k–10k", "10k–100k", "100k+", NOT_SURE],
          },
          {
            id: "q20",
            number: 20,
            kind: "single",
            title: "How would you describe the quality and consistency of that data?",
            columns: 2,
            options: [
              "Well structured and clean",
              "Mostly structured; some clean-up needed",
              "Inconsistent, duplicated or scattered",
              NOT_SURE,
            ],
          },
        ],
      },
      {
        id: "security",
        title: "Security & infrastructure",
        railMeta: "Q23, Q25, Q26–28",
        eyebrow: "Sections E & F · Questions 23, 25 and 26–28",
        description:
          "Model and data restrictions, agent permissions, existing tools, deployment and test environments.",
        questions: [
          {
            id: "q23",
            number: 23,
            kind: "single",
            title:
              "Are there restrictions on which AI models can be used or where data can be processed?",
            columns: 1,
            options: [
              "Any reputable cloud AI provider is acceptable",
              "Only through our own cloud account (e.g. Azure OpenAI, AWS Bedrock, Google Vertex AI)",
              "Data must stay in a specific country or region",
              "Self-hosted / on-premise models only",
              "Not decided yet",
            ],
          },
          {
            id: "q25",
            number: 25,
            kind: "single",
            title: "Whose permissions should an agent use when it acts?",
            columns: 3,
            options: [
              "The requesting user’s own permissions (acts on their behalf)",
              "A dedicated service account with fixed permissions",
              NOT_SURE,
            ],
            field: {
              label: "Identity provider in use",
              placeholder: "e.g. Microsoft Entra ID, Okta, Google, Keycloak, custom",
            },
          },
          {
            id: "q26",
            number: 26,
            kind: "multi",
            title: "Which AI or automation tools do you already use?",
            columns: 3,
            other: "full",
            options: [
              "LLM APIs (OpenAI, Claude, Gemini…)",
              "RPA (UiPath, Power Automate…)",
              "Workflow tools (n8n, Zapier, Airflow…)",
              "Vector database",
              "Existing MCP servers",
              "None",
            ],
          },
          {
            id: "q27",
            number: 27,
            kind: "single",
            title: "Where should the agentic solution be deployed?",
            columns: 2,
            options: [
              "In our cloud account",
              "In our on-premise environment",
              "Hosted and managed by Sketchmonk",
              "No preference",
            ],
          },
          {
            id: "q28",
            number: 28,
            kind: "single",
            title: "Do you have non-production environments we can build and test against?",
            columns: 2,
            options: [
              "Yes – sandbox / staging with realistic test data",
              "Staging exists, but with limited data or access",
              "Production only",
              NOT_SURE,
            ],
          },
        ],
      },
      {
        id: "files",
        title: "Files & hand-off",
        railMeta: "Material · notes · invite",
        eyebrow: "Final step · Files, notes and hand-off",
        description:
          "Anything you can share, anything else we should know, and who answers the business part.",
        questions: [shareQuestion, filesQuestion, notesQuestion],
      },
    ],
  },
};

export const otherRole = (role: Role): Role =>
  role === "business" ? "technical" : "business";

// ---------------------------------------------------------------------------
// Respondent details (step 01)

export type Details = {
  companyName: string;
  industry: string;
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  // The other role's email; also used for the hand-off invite
  otherEmail: string;
  otherName: string;
  date: string;
};

export const EMPTY_DETAILS: Details = {
  companyName: "",
  industry: "",
  fullName: "",
  jobTitle: "",
  email: "",
  phone: "",
  otherEmail: "",
  otherName: "",
  date: "",
};

export const MAX_LENGTHS = {
  short: 160,
  email: 254,
  phone: 40,
  answer: 5000,
} as const;

export type DetailsErrors = Partial<Record<keyof Details, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: string) {
  return EMAIL_PATTERN.test(value) && value.length <= MAX_LENGTHS.email;
}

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

  if (details.otherEmail.trim() && !isEmail(details.otherEmail.trim())) {
    errors.otherEmail = "Enter a full work email, e.g. name@company.com";
  }

  return errors;
}

// ---------------------------------------------------------------------------
// Answers and attachments

export type Answers = Record<string, string | string[]>;

export const ATTACHMENTS = {
  maxFiles: 10,
  // Leaves headroom under the Server Action body limit in next.config.ts
  maxTotalBytes: 10 * 1024 * 1024,
  extensions: [
    ".pdf",
    ".doc",
    ".docx",
    ".xls",
    ".xlsx",
    ".csv",
    ".ppt",
    ".pptx",
    ".txt",
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".webp",
    ".zip",
  ],
} as const;

export function hasAllowedExtension(fileName: string) {
  const lower = fileName.toLowerCase();
  return ATTACHMENTS.extensions.some((extension) => lower.endsWith(extension));
}

// Every question a role answers, in order
export function questionsFor(role: Role) {
  return PATHS[role].steps.flatMap((step) => step.questions);
}

// Readable answer for one question, or "" when it was skipped
export function formatAnswer(question: Question, answers: Answers): string {
  const value = answers[question.id];
  const parts: string[] = [];

  if (Array.isArray(value)) {
    for (const choice of value) {
      if (choice === OTHER_OPTION) {
        const other = answers[otherKey(question.id)];
        parts.push(typeof other === "string" && other.trim() ? `Other: ${other.trim()}` : "Other");
      } else {
        parts.push(choice);
      }
    }
  } else if (typeof value === "string" && value.trim()) {
    parts.push(value.trim());
  }

  const detail = answers[followUpKey(question.id)];
  if (question.followUp && value === question.followUp.when && typeof detail === "string" && detail.trim()) {
    parts.push(`${question.followUp.label} ${detail.trim()}`);
  }

  const field = answers[fieldKey(question.id)];
  if (question.field && typeof field === "string" && field.trim()) {
    parts.push(`${question.field.label}: ${field.trim()}`);
  }

  return parts.join(question.kind === "multi" ? ", " : "\n");
}

// Keeps only answers to known questions with allowed values, so the server
// never mails anything the form couldn't have produced.
export function sanitizeAnswers(input: unknown, roles: Role[]): Answers {
  const raw = (input ?? {}) as Record<string, unknown>;
  const clean: Answers = {};
  const text = (value: unknown) =>
    typeof value === "string" ? value.slice(0, MAX_LENGTHS.answer) : "";

  const seen = new Set<string>();
  for (const role of roles) {
    for (const question of questionsFor(role)) {
      if (seen.has(question.id) || question.kind === "files") continue;
      seen.add(question.id);
      const value = raw[question.id];

      if (question.kind === "textarea") {
        if (text(value).trim()) clean[question.id] = text(value);
      } else if (question.kind === "multi") {
        const allowed = new Set<string>([...(question.options ?? []), ...(question.other ? [OTHER_OPTION] : [])]);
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
        const field = text(raw[fieldKey(question.id)]).slice(0, MAX_LENGTHS.short);
        if (field.trim()) clean[fieldKey(question.id)] = field;
      }
    }
  }

  return clean;
}
