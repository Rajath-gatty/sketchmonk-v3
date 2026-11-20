"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { sendQuestionnaireInvite, submitQuestionnaire } from "./actions";
import {
  ATTACHMENTS,
  EMPTY_DETAILS,
  PATHS,
  fieldKey,
  followUpKey,
  formatAnswer,
  hasAllowedExtension,
  isEmail,
  isRole,
  otherKey,
  otherRole,
  questionMeta,
  validateDetails,
  type Answers,
  type Details,
  type DetailsErrors,
  type Question,
  type Role,
} from "./questions";
import {
  AttachedFile,
  Dropzone,
  Icon,
  NextStepTile,
  OptionGrid,
  OwnerTag,
  PartStatusRow,
  QaButton,
  QuestionBlock,
  RailNote,
  RolePreview,
  RoleTile,
  SegmentRow,
  StepperItem,
  TextArea,
  TextField,
  fonts,
  type StepStatus,
} from "./ui";

// ---------------------------------------------------------------------------
// Draft, saved in this browser so people can come back later

type Draft = {
  role: Role;
  step: number;
  maxStep: number;
  details: Details;
  answers: Answers;
  // Set by "Or answer the … part yourself": one person answers both parts
  bothParts: boolean;
  inviteSent: boolean;
};

const DRAFT_KEY = "sketchmonk-ai-questionnaire-draft";

function newDraft(role: Role, details: Details = EMPTY_DETAILS): Draft {
  return {
    role,
    step: 0,
    maxStep: 0,
    details: { ...details, date: details.date || today() },
    answers: {},
    bothParts: false,
    inviteSent: false,
  };
}

function today() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function readDraft(): Draft | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const draft = JSON.parse(raw) as Draft;
    if (!isRole(draft?.role) || typeof draft.step !== "number") return null;
    const steps = PATHS[draft.role].steps.length;
    return {
      ...newDraft(draft.role),
      ...draft,
      details: { ...EMPTY_DETAILS, ...draft.details },
      step: Math.min(Math.max(draft.step, 0), steps - 1),
      maxStep: Math.min(Math.max(draft.maxStep ?? 0, 0), steps - 1),
    };
  } catch {
    return null;
  }
}

function writeDraft(draft: Draft | null) {
  try {
    if (draft) window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    else window.localStorage.removeItem(DRAFT_KEY);
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Static content

const PREVIEW = {
  business: [
    { title: "Goals & Scope", range: "Q1–6" },
    { title: "Sensitive data & regulations", range: "Q21–22" },
    { title: "Agent autonomy", range: "Q24" },
    { title: "Ownership after launch", range: "Q29" },
  ],
  technical: [
    { title: "Current System Landscape", range: "Q7–11" },
    { title: "Integration Interfaces", range: "Q12–17" },
    { title: "Data & Knowledge", range: "Q18–20" },
    { title: "Model restrictions & permissions", range: "Q23, Q25" },
    { title: "Tools, deployment & environments", range: "Q26–28" },
  ],
};

const ROLE_TILES: Record<Role, { meta: string; description: string }> = {
  business: {
    meta: "10 questions · about 7 min",
    description: "Goals, workflows, compliance, autonomy and ownership.",
  },
  technical: {
    meta: "19 questions · about 13 min",
    description: "Systems, integrations, data, security set-up and infrastructure.",
  },
};

const NEXT_STEPS = [
  {
    index: "/0.1",
    title: "We review your answers",
    body: "Our engineers map how agents could connect to your systems — existing APIs, new MCP servers or other integration routes.",
  },
  {
    index: "/0.2",
    title: "Discovery call",
    body: "A deeper, industry-specific session. Anything you marked ‘Not sure’ gets covered here.",
  },
  {
    index: "/0.3",
    title: "Approach & initial estimate",
    body: "A realistic approach for your first workflows, with an initial estimate.",
  },
];

const ACCEPT = ATTACHMENTS.extensions.join(",");

// ---------------------------------------------------------------------------

export default function Questionnaire({ initialRole }: { initialRole?: Role }) {
  const router = useRouter();
  // Today's date is filled in after hydration, in the visitor's time zone
  const [draft, setDraft] = useState<Draft>(() => ({
    ...newDraft(initialRole ?? "business"),
    details: EMPTY_DETAILS,
  }));
  const [restored, setRestored] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [errors, setErrors] = useState<DetailsErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState<{ inviteSent: boolean } | null>(null);
  const [inviteState, setInviteState] = useState<{ status: "idle" | "sending" | "sent"; error?: string }>(
    { status: "idle" },
  );
  const [isSubmitting, startSubmit] = useTransition();
  // Honeypot, hidden from people; see submitQuestionnaire
  const [website, setWebsite] = useState("");
  const rolePickerRef = useRef<HTMLDivElement>(null);
  // Set once a submission succeeds, so no pending autosave writes the draft back
  const clearedRef = useRef(false);
  const rolePickerName = useId();

  const path = PATHS[draft.role];
  const step = path.steps[draft.step];
  const lastStep = path.steps.length - 1;
  const isFinal = draft.step === lastStep;

  // Pick up a saved draft, unless the link asks for the other role
  useEffect(() => {
    const saved = readDraft();
    if (saved && (!initialRole || saved.role === initialRole)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
      setDraft(saved);
    } else {
      setDraft((current) => ({ ...current, details: { ...current.details, date: today() } }));
    }
    setRestored(true);
  }, [initialRole]);

  // Autosave while typing. Step changes save straight away (see goTo), and
  // closing or hiding the tab flushes anything still waiting.
  useEffect(() => {
    if (!restored || submitted) return;
    const save = () => {
      if (!clearedRef.current && writeDraft(draft)) setDraftSaved(true);
    };
    const timer = window.setTimeout(save, 400);
    window.addEventListener("pagehide", save);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pagehide", save);
    };
  }, [draft, restored, submitted]);

  const update = (changes: Partial<Draft>) => setDraft((current) => ({ ...current, ...changes }));

  const setDetail = (key: keyof Details, value: string) => {
    setDraft((current) => ({ ...current, details: { ...current.details, [key]: value } }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
    if (key === "otherEmail" || key === "otherName") setInviteState({ status: "idle" });
  };

  const setAnswer = (key: string, value: string | string[]) =>
    setDraft((current) => ({ ...current, answers: { ...current.answers, [key]: value } }));

  const scrollToTop = () => window.scrollTo({ top: 0 });

  // Moving between steps saves the draft immediately, so the step just left
  // is in localStorage even if the tab closes right after.
  const goTo = (index: number) => {
    setSubmitError("");
    const next = { ...draft, step: index, maxStep: Math.max(draft.maxStep, index) };
    setDraft(next);
    if (restored && !clearedRef.current && writeDraft(next)) setDraftSaved(true);
    scrollToTop();
  };

  const focusField = (name: string) => {
    const field = document.querySelector<HTMLInputElement>(`[name="${name}"]`);
    field?.focus();
    field?.scrollIntoView({ block: "center" });
  };

  const detailsAreValid = () => {
    const found = validateDetails(draft.details);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) focusField(first);
    return !first;
  };

  const handleContinue = () => {
    if (draft.step === 0 && !detailsAreValid()) return;
    goTo(draft.step + 1);
  };

  const changeRole = () => {
    if (submitted) {
      // Start the other part, keeping who they are
      clearedRef.current = false;
      setSubmitted(null);
      setFiles([]);
      setDraft(newDraft(otherRole(draft.role), draft.details));
      scrollToTop();
      return;
    }
    if (draft.step === 0) {
      rolePickerRef.current?.scrollIntoView({ block: "start" });
      return;
    }
    goTo(0);
  };

  const selectRole = (role: Role) => {
    if (role === draft.role) return;
    setInviteState({ status: "idle" });
    update({ role, maxStep: 0, bothParts: false, inviteSent: false });
  };

  const answerOtherPart = () => {
    setInviteState({ status: "idle" });
    const next = { ...draft, role: otherRole(draft.role), step: 1, maxStep: 1, bothParts: true };
    setDraft(next);
    if (writeDraft(next)) setDraftSaved(true);
    scrollToTop();
  };

  const addFiles = (incoming: File[]) => {
    setFileError("");
    const next = [...files];
    for (const file of incoming) {
      if (!hasAllowedExtension(file.name)) {
        setFileError(`${file.name} isn’t a supported file type.`);
        continue;
      }
      if (next.some((existing) => existing.name === file.name && existing.size === file.size)) continue;
      next.push(file);
    }
    const total = next.reduce((sum, file) => sum + file.size, 0);
    if (next.length > ATTACHMENTS.maxFiles || total > ATTACHMENTS.maxTotalBytes) {
      setFileError("Attach up to 10 files, 10 MB in total.");
      return;
    }
    setFiles(next);
  };

  const sendInvite = async () => {
    const email = draft.details.otherEmail.trim();
    if (!isEmail(email)) {
      setErrors((current) => ({
        ...current,
        otherEmail: "Enter a full work email, e.g. name@company.com",
      }));
      focusField("otherEmail");
      return;
    }
    setInviteState({ status: "sending" });
    const result = await sendQuestionnaireInvite({ role: draft.role, details: draft.details });
    if (result.ok) {
      setInviteState({ status: "sent" });
      update({ inviteSent: true });
    } else {
      setInviteState({ status: "idle", error: result.error });
    }
  };

  const handleSubmit = () => {
    setSubmitError("");
    const found = validateDetails(draft.details);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      // The invite email is on this step; anything else lives on step 01
      if (Object.keys(found).length === 1 && found.otherEmail && !draft.bothParts) {
        focusField("otherEmail");
      } else {
        goTo(0);
      }
      return;
    }

    const formData = new FormData();
    formData.set(
      "payload",
      JSON.stringify({
        role: draft.role,
        details: draft.details,
        answers: draft.answers,
        bothParts: draft.bothParts,
        sendInvite: !draft.inviteSent && Boolean(draft.details.otherEmail.trim()),
        website,
      }),
    );
    files.forEach((file) => formData.append("files", file));

    startSubmit(async () => {
      try {
        const result = await submitQuestionnaire(formData);
        if (!result.ok) {
          setSubmitError(result.error);
          return;
        }
        // Submitted: drop the saved draft from this browser
        clearedRef.current = true;
        writeDraft(null);
        setDraftSaved(false);
        setSubmitted({ inviteSent: draft.inviteSent || result.inviteSent });
        scrollToTop();
      } catch {
        setSubmitError("Something went wrong. Please try again.");
      }
    });
  };

  const saveAndExit = () => {
    writeDraft(draft);
    router.push("/");
  };

  const statusFor = (index: number): StepStatus =>
    submitted || index < draft.step ? "complete" : index === draft.step ? "current" : "upcoming";

  return (
    <div className="site-container pb-[120px]" data-qa-print={submitted ? "" : undefined}>
      <div className="print:hidden">
        {/* Form bar */}
        <div className="flex items-center gap-4 border-b border-qa-line pt-5 pb-3">
          <p className={cn(fonts.monoCaps, "flex min-w-0 flex-1 items-center gap-2")}>
            <span className="hidden shrink-0 text-qa-muted sm:inline">Agentic Transformation</span>
            <span aria-hidden className="hidden text-qa-faint sm:inline">
              /
            </span>
            <span className="truncate text-qa-ink">
              Technical screening · {draft.bothParts ? "Both parts" : `${path.label} part`}
            </span>
          </p>
          {!submitted && (
            <>
              {draftSaved && (
                <p className={cn(fonts.mono, "hidden shrink-0 items-center gap-1.5 text-qa-muted sm:flex")}>
                  <Icon name="check-muted" />
                  Draft saved
                </p>
              )}
              <QaButton variant="ghost" onClick={saveAndExit} className="py-1.5">
                Save &amp; exit
              </QaButton>
            </>
          )}
        </div>

        <div className="flex items-start gap-12 pt-12 xl:gap-24">
          {/* Rail */}
          <aside className="hidden w-80 shrink-0 flex-col gap-8 lg:sticky lg:top-28 lg:flex">
            <div className="flex flex-col gap-1.5">
              <p className={cn(fonts.monoCaps, "text-qa-signal-contrast")}>
                {draft.bothParts ? "Both parts" : path.railHead}
              </p>
              <p className={cn(fonts.body14, "text-qa-muted")}>
                {submitted ? "All your questions are done" : path.railMeta}
              </p>
            </div>
            <ol aria-label="Steps" className="flex flex-col border-x border-t border-qa-line">
              {path.steps.map((item, index) => (
                <StepperItem
                  key={item.id}
                  index={String(index + 1).padStart(2, "0")}
                  title={item.title}
                  meta={item.railMeta}
                  status={statusFor(index)}
                  onSelect={!submitted && index <= draft.maxStep ? () => goTo(index) : undefined}
                />
              ))}
            </ol>
            {!submitted && <RailNote title={path.railNote.title} body={path.railNote.body} />}
          </aside>

          {/* Main */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex flex-wrap items-center gap-2.5 pb-5">
              <p className={cn(fonts.monoCaps, "text-qa-muted")}>Answering as</p>
              <OwnerTag role={draft.role} label={path.label} />
              <QaButton variant="ghost" onClick={changeRole} className="py-1">
                Change role
              </QaButton>
            </div>

            {submitted ? (
              <Submitted
                draft={draft}
                inviteSent={submitted.inviteSent}
                onReminder={sendQuestionnaireInvite}
              />
            ) : (
              <form
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  if (isFinal) handleSubmit();
                  else handleContinue();
                }}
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
                      onChange={(event) => setWebsite(event.target.value)}
                    />
                  </label>
                </div>

                <Progress step={draft.step} total={path.steps.length} />

                {draft.step === 0 ? (
                  <>
                    <div className="flex flex-col gap-4 py-14">
                      <p className={cn(fonts.monoCaps, "text-qa-signal-contrast")}>{step.eyebrow}</p>
                      <h1 className={cn(fonts.display60, "text-qa-ink")}>Agentic Transformation</h1>
                      <p className={cn(fonts.heading28, "text-qa-muted")}>
                        Technical Screening Questionnaire
                      </p>
                      <p className={cn(fonts.body18, "text-qa-muted")}>
                        Thank you for considering Sketchmonk to bring AI agents into your systems.
                        This short questionnaire helps our engineering team understand how your
                        current applications work and how agents could connect to them – through
                        existing APIs, new MCP (Model Context Protocol) servers, or other integration
                        routes. Your answers let us propose a realistic approach and an initial
                        estimate before a deeper, industry-specific discovery call.
                      </p>
                    </div>

                    <div ref={rolePickerRef} className="scroll-mt-28">
                      <QuestionBlock
                        meta="Your role · Choose one"
                        title="Which part are you filling in?"
                        helper="We only show the questions for your role. The other person gets their own link at the end."
                        titleId="qa-role-title"
                      >
                        <div
                          role="radiogroup"
                          aria-labelledby="qa-role-title"
                          className="grid border-t border-l border-qa-line sm:grid-cols-2"
                        >
                          {(["business", "technical"] as const).map((role) => (
                            <RoleTile
                              key={role}
                              name={rolePickerName}
                              checked={draft.role === role}
                              title={PATHS[role].label}
                              meta={ROLE_TILES[role].meta}
                              description={ROLE_TILES[role].description}
                              onSelect={() => selectRole(role)}
                            />
                          ))}
                        </div>
                        <RolePreview
                          youAnswer={PREVIEW[draft.role]}
                          otherHeading={`Your ${PATHS[otherRole(draft.role)].label.toLowerCase()} answers`}
                          otherAnswers={PREVIEW[otherRole(draft.role)]}
                          note="Invite them at the end of your part"
                        />
                      </QuestionBlock>
                    </div>

                    <QuestionBlock
                      meta="Your details · * Required"
                      title="Respondent details"
                      helper="So we know who to follow up with. If you have diagrams or API documentation, you can attach them in the final step."
                    >
                      <div className="grid gap-6 sm:grid-cols-2">
                        <TextField
                          label="Company name *"
                          name="companyName"
                          autoComplete="organization"
                          placeholder="Registered company name"
                          value={draft.details.companyName}
                          error={errors.companyName}
                          onChange={(event) => setDetail("companyName", event.target.value)}
                        />
                        <TextField
                          label="Industry"
                          name="industry"
                          placeholder="e.g. Manufacturing, FinTech, Healthcare"
                          value={draft.details.industry}
                          error={errors.industry}
                          onChange={(event) => setDetail("industry", event.target.value)}
                        />
                        <TextField
                          label="Your name *"
                          name="fullName"
                          autoComplete="name"
                          placeholder="Full name"
                          value={draft.details.fullName}
                          error={errors.fullName}
                          onChange={(event) => setDetail("fullName", event.target.value)}
                        />
                        <TextField
                          label="Role / title"
                          name="jobTitle"
                          autoComplete="organization-title"
                          placeholder="e.g. CTO, Head of IT"
                          value={draft.details.jobTitle}
                          error={errors.jobTitle}
                          onChange={(event) => setDetail("jobTitle", event.target.value)}
                        />
                        <TextField
                          label="Email *"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="name@company.com"
                          value={draft.details.email}
                          error={errors.email}
                          onChange={(event) => setDetail("email", event.target.value)}
                        />
                        <TextField
                          label="Phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+91 00000 00000"
                          value={draft.details.phone}
                          error={errors.phone}
                          onChange={(event) => setDetail("phone", event.target.value)}
                        />
                        <TextField
                          label={`${PATHS[otherRole(draft.role)].label}’s email (optional)`}
                          name="otherEmail"
                          type="email"
                          placeholder="We’ll send them their part at the end"
                          value={draft.details.otherEmail}
                          error={errors.otherEmail}
                          onChange={(event) => setDetail("otherEmail", event.target.value)}
                        />
                        <DateField
                          value={draft.details.date}
                          onChange={(value) => setDetail("date", value)}
                        />
                      </div>
                    </QuestionBlock>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col gap-4 py-14">
                      <p className={cn(fonts.monoCaps, "text-qa-signal-contrast")}>{step.eyebrow}</p>
                      <h2 className={cn(fonts.display60, "text-qa-ink")}>{step.title}</h2>
                      <p className={cn(fonts.body18, "text-qa-muted")}>{step.description}</p>
                      {step.callout && (
                        <p
                          className={cn(
                            fonts.body14,
                            "flex items-center gap-2.5 self-start bg-qa-signal px-4 py-3 text-qa-ink",
                          )}
                        >
                          <Icon name="info" />
                          {step.callout}
                        </p>
                      )}
                    </div>

                    {step.questions.map((question) => (
                      <QuestionField
                        key={question.id}
                        question={question}
                        answers={draft.answers}
                        onAnswer={setAnswer}
                        files={files}
                        fileError={fileError}
                        onAddFiles={addFiles}
                        onRemoveFile={(index) =>
                          setFiles((current) => current.filter((_, i) => i !== index))
                        }
                      />
                    ))}

                    {isFinal && !draft.bothParts && (
                      <section className="flex flex-col gap-5 border-t border-qa-line-strong pt-10 pb-12">
                        <div className="flex flex-col gap-2">
                          <p className={cn(fonts.monoCaps, "text-qa-signal-contrast")}>
                            Hand-off · optional
                          </p>
                          <h3 className={cn(fonts.title22, "text-qa-ink")}>{path.invite.title}</h3>
                          <p className={cn(fonts.body16, "text-qa-muted")}>{path.invite.body}</p>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2">
                          <TextField
                            label="Their work email"
                            name="otherEmail"
                            type="email"
                            placeholder="name@company.com"
                            value={draft.details.otherEmail}
                            error={errors.otherEmail}
                            onChange={(event) => setDetail("otherEmail", event.target.value)}
                          />
                          <TextField
                            label="Their name (optional)"
                            name="otherName"
                            placeholder="Full name"
                            maxLength={160}
                            value={draft.details.otherName}
                            onChange={(event) => setDetail("otherName", event.target.value)}
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-4">
                          <QaButton
                            variant="secondary"
                            onClick={sendInvite}
                            disabled={inviteState.status === "sending"}
                          >
                            {inviteState.status === "sending"
                              ? "Sending…"
                              : inviteState.status === "sent"
                                ? "Send again"
                                : "Send invite"}
                          </QaButton>
                          <QaButton variant="ghost" onClick={answerOtherPart}>
                            {path.invite.answerYourself}
                          </QaButton>
                        </div>
                        <div aria-live="polite">
                          {inviteState.status === "sent" && (
                            <p className={cn(fonts.mono, "flex items-center gap-1.5 text-qa-signal-contrast")}>
                              <Icon name="check-muted" />
                              Invite sent to {draft.details.otherEmail}
                            </p>
                          )}
                          {inviteState.error && (
                            <p className={cn(fonts.body14, "flex items-start gap-2 text-qa-danger")}>
                              <Icon name="error" className="mt-[3px]" />
                              {inviteState.error}
                            </p>
                          )}
                        </div>
                      </section>
                    )}
                  </>
                )}

                {submitError && (
                  <p
                    role="alert"
                    className={cn(fonts.body14, "mb-6 flex items-start gap-2 text-qa-danger")}
                  >
                    <Icon name="error" className="mt-[3px]" />
                    {submitError}
                  </p>
                )}

                {/* Step actions */}
                <div className="flex items-center gap-6 border-t border-qa-ink pt-8">
                  {draft.step > 0 && (
                    <QaButton variant="ghost" iconLeft onClick={() => goTo(draft.step - 1)}>
                      Back
                    </QaButton>
                  )}
                  <p
                    className={cn(
                      fonts.mono,
                      "min-w-0 flex-1 text-qa-muted",
                      draft.step > 0 && "hidden text-right sm:block",
                    )}
                  >
                    {draft.step === 0
                      ? "You can save and come back at any time."
                      : isFinal
                        ? "Sent securely to the Sketchmonk engineering team"
                        : `Next: ${path.steps[draft.step + 1].title}`}
                  </p>
                  <QaButton
                    type="submit"
                    iconRight
                    disabled={isSubmitting}
                    className={cn(draft.step > 0 && "ml-auto sm:ml-0")}
                  >
                    {draft.step === 0
                      ? path.startLabel
                      : !isFinal
                        ? "Continue"
                        : isSubmitting
                          ? "Submitting…"
                          : draft.bothParts
                            ? "Submit both parts"
                            : "Submit my part"}
                  </QaButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {submitted && <PrintSummary draft={draft} files={files} />}
    </div>
  );
}

// ---------------------------------------------------------------------------

function Progress({ step, total }: { step: number; total: number }) {
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <p className={cn(fonts.monoCaps, "text-qa-ink")}>
          Step {pad(step + 1)} / {pad(total)}
        </p>
        <p className={cn(fonts.mono, "text-qa-muted")}>
          {step} of {total} steps done
        </p>
      </div>
      <div
        role="progressbar"
        aria-label="Questionnaire progress"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={step}
        className="flex gap-1"
      >
        {Array.from({ length: total }, (_, index) => (
          <span
            key={index}
            className={cn(
              "h-1 flex-1",
              index < step ? "bg-qa-ink" : index === step ? "bg-qa-signal-contrast" : "bg-qa-line-strong",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function DateField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <TextField
      ref={inputRef}
      label="Date"
      name="date"
      type="date"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="[&_input::-webkit-calendar-picker-indicator]:hidden"
      trailing={
        <button
          type="button"
          aria-label="Open calendar"
          onClick={() => inputRef.current?.showPicker?.()}
          className="focus-visible:outline-2 focus-visible:outline-qa-signal-contrast"
        >
          <Icon name="calendar" />
        </button>
      }
    />
  );
}

function QuestionField({
  question,
  answers,
  onAnswer,
  files,
  fileError,
  onAddFiles,
  onRemoveFile,
}: {
  question: Question;
  answers: Answers;
  onAnswer: (key: string, value: string | string[]) => void;
  files: File[];
  fileError: string;
  onAddFiles: (files: File[]) => void;
  onRemoveFile: (index: number) => void;
}) {
  const titleId = `qa-${question.id}-title`;
  const value = answers[question.id];
  const text = (key: string) => {
    const stored = answers[key];
    return typeof stored === "string" ? stored : "";
  };

  return (
    <QuestionBlock
      meta={questionMeta(question)}
      title={question.title}
      helper={question.helper}
      titleId={titleId}
    >
      {(question.kind === "multi" || question.kind === "single") && (
        <OptionGrid
          question={question}
          value={value}
          otherText={text(otherKey(question.id))}
          onChange={(next) => onAnswer(question.id, next)}
          onOtherTextChange={(next) => onAnswer(otherKey(question.id), next)}
          labelledBy={titleId}
        />
      )}

      {question.kind === "segment" && (
        <SegmentRow
          question={question}
          value={typeof value === "string" ? value : undefined}
          onChange={(next) => onAnswer(question.id, next)}
          labelledBy={titleId}
        />
      )}

      {question.kind === "textarea" && (
        <TextArea
          label={question.title}
          showLabel={false}
          maxLength={5000}
          placeholder={question.placeholder}
          value={text(question.id)}
          onChange={(event) => onAnswer(question.id, event.target.value)}
        />
      )}

      {question.kind === "files" && (
        <div className="flex flex-col gap-3">
          <Dropzone accept={ACCEPT} onFiles={onAddFiles} />
          {files.map((file, index) => (
            <AttachedFile key={`${file.name}-${file.size}`} file={file} onRemove={() => onRemoveFile(index)} />
          ))}
          {fileError && (
            <p role="alert" className={cn(fonts.body14, "flex items-start gap-2 text-qa-danger")}>
              <Icon name="error" className="mt-[3px]" />
              {fileError}
            </p>
          )}
        </div>
      )}

      {question.followUp && value === question.followUp.when && (
        <div className="border-l-2 border-qa-signal-contrast pl-6">
          <TextArea
            label={question.followUp.label}
            maxLength={5000}
            placeholder={question.followUp.placeholder}
            value={text(followUpKey(question.id))}
            onChange={(event) => onAnswer(followUpKey(question.id), event.target.value)}
          />
        </div>
      )}

      {question.field && (
        <TextField
          label={question.field.label}
          placeholder={question.field.placeholder}
          maxLength={160}
          value={text(fieldKey(question.id))}
          onChange={(event) => onAnswer(fieldKey(question.id), event.target.value)}
        />
      )}
    </QuestionBlock>
  );
}

function Submitted({
  draft,
  inviteSent,
  onReminder,
}: {
  draft: Draft;
  inviteSent: boolean;
  onReminder: typeof sendQuestionnaireInvite;
}) {
  const [reminder, setReminder] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [copied, setCopied] = useState(false);
  const path = PATHS[draft.role];
  const other = PATHS[otherRole(draft.role)];
  const done = (count: number) => `${count} questions · submitted today`;

  const sendReminder = async () => {
    setReminder("sending");
    const result = await onReminder({ role: draft.role, details: draft.details });
    setReminder(result.ok ? "sent" : "failed");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/aitransformationqa?role=${other.role}`,
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  let otherMeta = "Not invited yet — share their link with them";
  let otherAction = (
    <QaButton variant="ghost" onClick={copyLink} className="py-2">
      {copied ? "Link copied" : "Copy their link"}
    </QaButton>
  );
  if (draft.bothParts) {
    otherMeta = done(other.questionCount);
    otherAction = <></>;
  } else if (inviteSent) {
    otherMeta = `Invited — ${draft.details.otherEmail} · not started yet`;
    otherAction = (
      <QaButton
        variant="ghost"
        onClick={sendReminder}
        disabled={reminder === "sending" || reminder === "sent"}
        className="py-2"
      >
        {reminder === "sent"
          ? "Reminder sent"
          : reminder === "failed"
            ? "Try again"
            : reminder === "sending"
              ? "Sending…"
              : "Send a reminder"}
      </QaButton>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-4 pt-6 pb-14">
        <div className="flex size-16 items-center justify-center bg-qa-signal">
          <Icon name="check-success" />
        </div>
        <div aria-hidden className="h-4" />
        <p className={cn(fonts.monoCaps, "text-qa-signal-contrast")}>
          {draft.bothParts ? "Submitted · Both parts" : path.submitted.eyebrow}
        </p>
        <h1 className={cn(fonts.display60, "text-qa-ink")}>
          {draft.bothParts ? "Your answers are in." : "Your part is in."}
        </h1>
        <p className={cn(fonts.body18, "text-qa-muted")}>
          {draft.bothParts
            ? "We have your business and technical answers. Sketchmonk will review the full brief and get back to you."
            : path.submitted.description}
        </p>
      </div>

      <div className="flex flex-col border-x border-t border-qa-line">
        <PartStatusRow
          role={path.role}
          tag={path.tag}
          title={`${path.label} part`}
          meta={done(path.questionCount)}
          done
        />
        <PartStatusRow
          role={other.role}
          tag={other.tag}
          title={`${other.label} part`}
          meta={otherMeta}
          done={draft.bothParts}
          action={otherAction}
        />
      </div>

      <div className="flex flex-col gap-5 py-14">
        <p className={cn(fonts.monoCaps, "text-qa-muted")}>What happens next</p>
        <div className="flex flex-col border-t border-l border-qa-line md:flex-row">
          {NEXT_STEPS.map((tile) => (
            <NextStepTile key={tile.index} {...tile} />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-qa-ink pt-8">
        <QaButton variant="secondary" onClick={() => window.print()}>
          Download a copy (PDF)
        </QaButton>
        <QaButton variant="ghost" href="/" iconRight>
          Back to sketchmonk.com
        </QaButton>
      </div>
    </div>
  );
}

// Print-only copy of the answers, for "Download a copy (PDF)"
function PrintSummary({ draft, files }: { draft: Draft; files: File[] }) {
  const roles: Role[] = draft.bothParts ? [otherRole(draft.role), draft.role] : [draft.role];
  const { details } = draft;
  const seen = new Set<string>();
  const rows: [string, string][] = [
    ["Company", details.companyName],
    ["Industry", details.industry],
    ["Name", details.fullName],
    ["Role / title", details.jobTitle],
    ["Email", details.email],
    ["Phone", details.phone],
    ["Date", details.date],
  ];

  return (
    <div className="hidden text-black print:block">
      <p className={cn(fonts.monoCaps)}>Sketchmonk · Agentic Transformation</p>
      <h1 className="mt-2 text-3xl">Technical Screening Questionnaire</h1>
      <p className="mt-1 text-sm">
        {roles.map((role) => PATHS[role].label).join(" + ")} part
      </p>
      <dl className="mt-6 grid grid-cols-[10rem_1fr] gap-x-4 gap-y-1 text-sm">
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="font-semibold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
      </dl>
      {roles.map((role) =>
        PATHS[role].steps.slice(1).map((step) => (
          <section key={`${role}-${step.id}`} className="mt-6 break-inside-avoid-page">
            <h2 className="border-b border-black pb-1 text-lg font-medium">{step.title}</h2>
            {step.questions
              .filter((question) => {
                if (seen.has(question.id)) return false;
                seen.add(question.id);
                return true;
              })
              .map((question) => (
                <div key={question.id} className="mt-3 break-inside-avoid text-sm">
                  <p className="font-semibold">
                    {question.number ? `Q${question.number} · ` : ""}
                    {question.title}
                  </p>
                  <p className="whitespace-pre-wrap">
                    {question.kind === "files"
                      ? files.map((file) => file.name).join(", ") || "None"
                      : formatAnswer(question, draft.answers) || "Not answered"}
                  </p>
                </div>
              ))}
          </section>
        )),
      )}
    </div>
  );
}
