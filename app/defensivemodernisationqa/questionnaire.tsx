"use client";

import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { officeLocations, telephoneHref } from "../content/site";
import {
  AttachedFile,
  Dropzone,
  Icon,
  NextStepTile,
  OptionGrid,
  QaButton,
  QuestionBlock,
  RailNote,
  SegmentRow,
  StepperItem,
  TextArea,
  TextField,
  fonts,
  type StepStatus,
} from "../aitransformationqa/ui";
import { submitDefensiveModernisationQuestionnaire } from "./actions";
import {
  ATTACHMENTS,
  DURATION,
  EMPTY_DETAILS,
  QUESTION_COUNT,
  SECTIONS,
  STEPS,
  fieldKey,
  followUpKey,
  formatAnswer,
  hasAllowedExtension,
  isCompromise,
  otherKey,
  questionMeta,
  validateDetails,
  type Answers,
  type Details,
  type DetailsErrors,
  type Question,
} from "./questions";

// ---------------------------------------------------------------------------
// Draft, saved in this browser so people can come back later

type Draft = {
  step: number;
  maxStep: number;
  details: Details;
  answers: Answers;
};

const DRAFT_KEY = "sketchmonk-defensive-modernisation-questionnaire-draft";

function newDraft(): Draft {
  return { step: 0, maxStep: 0, details: EMPTY_DETAILS, answers: {} };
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
    if (typeof draft?.step !== "number") return null;
    const last = STEPS.length - 1;
    return {
      ...newDraft(),
      ...draft,
      details: { ...EMPTY_DETAILS, ...draft.details },
      answers: draft.answers ?? {},
      step: Math.min(Math.max(draft.step, 0), last),
      maxStep: Math.min(Math.max(draft.maxStep ?? 0, 0), last),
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

const PAGE_TITLE = "Defensive Modernization Sprint";

const EMERGENCY_LINES = officeLocations.map((office) => ({
  city: office.locality,
  telephone: office.telephone.replace(/-/g, " "),
  href: telephoneHref(office.telephone),
}));

const HOW_TO: ReactNode[] = [
  "Your answers save in this browser as you go, so you can stop and come back later.",
  <>
    Answer what you can. <strong className="font-semibold">‘Not sure’ is a perfectly good answer</strong>;
    we will cover it on the discovery call.
  </>,
  "A technical lead or IT owner is usually best placed to answer Sections B to E.",
  "Please don’t include passwords, keys or other secrets in this form.",
  "If you have reports or dependency files, you can attach them in the final step.",
];

const NEXT_STEPS = [
  {
    index: "/0.1",
    title: "We review your answers",
    body: "Our engineers map what is exposed, which components are past end-of-life and how safely each system can be changed.",
  },
  {
    index: "/0.2",
    title: "Technical discovery call",
    body: "A deeper session on your systems. Anything you marked ‘Not sure’ gets covered here.",
  },
  {
    index: "/0.3",
    title: "Sprint scope & initial estimate",
    body: "A realistic Defensive Modernization Sprint for your systems, with an initial estimate.",
  },
];

const ACCEPT = ATTACHMENTS.extensions.join(",");

// ---------------------------------------------------------------------------

export default function DefensiveModernisationQuestionnaire() {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(newDraft);
  const [restored, setRestored] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [errors, setErrors] = useState<DetailsErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, startSubmit] = useTransition();
  // Honeypot, hidden from people; see submitDefensiveModernisationQuestionnaire
  const [website, setWebsite] = useState("");
  // Set once a submission succeeds, so no pending autosave writes the draft back
  const clearedRef = useRef(false);

  const step = STEPS[draft.step];
  const lastStep = STEPS.length - 1;
  const isFinal = draft.step === lastStep;

  // Pick up a saved draft. Today's date is filled in after hydration, in the
  // visitor's time zone.
  useEffect(() => {
    const saved = readDraft();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
    setDraft(
      saved ?? ((current) => ({ ...current, details: { ...current.details, date: today() } })),
    );
    setRestored(true);
  }, []);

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

  const setDetail = (key: keyof Details, value: string) => {
    setDraft((current) => ({ ...current, details: { ...current.details, [key]: value } }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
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

  const handleSubmit = () => {
    setSubmitError("");
    const found = validateDetails(draft.details);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      goTo(0);
      return;
    }

    const formData = new FormData();
    formData.set(
      "payload",
      JSON.stringify({ details: draft.details, answers: draft.answers, website }),
    );
    files.forEach((file) => formData.append("files", file));

    startSubmit(async () => {
      try {
        const result = await submitDefensiveModernisationQuestionnaire(formData);
        if (!result.ok) {
          setSubmitError(result.error);
          return;
        }
        // Submitted: drop the saved draft from this browser
        clearedRef.current = true;
        writeDraft(null);
        setDraftSaved(false);
        setSubmitted(true);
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
            <span className="hidden shrink-0 text-qa-muted sm:inline">Defensive Modernization</span>
            <span aria-hidden className="hidden text-qa-faint sm:inline">
              /
            </span>
            <span className="truncate text-qa-ink">Technical screening</span>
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
              <p className={cn(fonts.monoCaps, "text-qa-signal-contrast")}>{PAGE_TITLE}</p>
              <p className={cn(fonts.body14, "text-qa-muted")}>
                {submitted ? "All questions are done" : `${QUESTION_COUNT} questions · ${DURATION}`}
              </p>
            </div>
            <ol aria-label="Steps" className="flex flex-col border-x border-t border-qa-line">
              {STEPS.map((item, index) => (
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
            {!submitted && (
              <RailNote
                title="‘Not sure’ is a good answer"
                body="Answer what you can; we cover the rest on the discovery call. Please don’t include passwords, keys or other secrets."
              />
            )}
          </aside>

          {/* Main */}
          <div className="flex min-w-0 flex-1 flex-col">
            {submitted ? (
              <Submitted urgent={isCompromise(draft.answers)} />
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

                <Progress step={draft.step} total={STEPS.length} />

                {draft.step === 0 ? (
                  <>
                    <div className="flex flex-col gap-4 py-14">
                      <p className={cn(fonts.monoCaps, "text-qa-signal-contrast")}>{step.eyebrow}</p>
                      <h1 className={cn(fonts.display60, "text-qa-ink")}>{PAGE_TITLE}</h1>
                      <p className={cn(fonts.mono, "text-qa-muted")}>
                        Stage 1 screening · {QUESTION_COUNT} questions · {DURATION}
                      </p>
                      <p className={cn(fonts.body18, "text-qa-muted")}>
                        Thank you for considering Sketchmonk to secure and modernize your legacy
                        systems. This short questionnaire helps our engineering team understand what
                        you run, where it is exposed, and how safely it can be changed. Your answers
                        let us scope a realistic Defensive Modernization Sprint and an initial
                        estimate before a deeper technical discovery call.
                      </p>
                    </div>

                    <div className="grid gap-6 pb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,18rem)]">
                      <HowToComplete />
                      <UrgentCallout />
                    </div>

                    <QuestionBlock
                      meta="Your details · * Required"
                      title="Respondent details"
                      helper="So we know who to follow up with."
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
                          label="Technical contact (if different)"
                          name="technicalContact"
                          placeholder="Name and email"
                          value={draft.details.technicalContact}
                          error={errors.technicalContact}
                          onChange={(event) => setDetail("technicalContact", event.target.value)}
                        />
                        <DateField
                          value={draft.details.date}
                          onChange={(value) => setDetail("date", value)}
                        />
                      </div>
                    </QuestionBlock>

                    <SectionOverview />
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
                        : `Next: ${STEPS[draft.step + 1].title}`}
                  </p>
                  <QaButton
                    type="submit"
                    iconRight
                    disabled={isSubmitting}
                    className={cn(draft.step > 0 && "ml-auto sm:ml-0")}
                  >
                    {draft.step === 0
                      ? `Start ${STEPS[1].title}`
                      : !isFinal
                        ? "Continue"
                        : isSubmitting
                          ? "Submitting…"
                          : "Submit questionnaire"}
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

function HowToComplete() {
  return (
    <section aria-labelledby="dm-how-to" className="flex flex-col gap-4 bg-qa-signal p-6 sm:p-8">
      <h2 id="dm-how-to" className={cn(fonts.label, "text-qa-signal-contrast")}>
        How to complete this form
      </h2>
      <ul className="flex flex-col gap-3">
        {HOW_TO.map((item, index) => (
          <li key={index} className={cn(fonts.body16, "flex items-start gap-3.5 text-qa-ink")}>
            <span aria-hidden className="mt-[9px] size-1.5 shrink-0 bg-qa-signal-contrast" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// "Suspect a compromise?" panel, on step 01, under Q24 and after submitting
function UrgentCallout({ className }: { className?: string }) {
  return (
    <aside
      aria-label="Suspect a compromise?"
      className={cn("flex flex-col gap-3 bg-qa-urgent p-6 text-white sm:p-8", className)}
    >
      <p className={cn(fonts.label, "text-qa-urgent-soft")}>Suspect a compromise?</p>
      <p className={cn(fonts.title22, "text-white")}>Don’t wait for this form.</p>
      <p className={cn(fonts.body16, "text-white/90")}>
        Call us and we will start with incident response.
      </p>
      <ul className="mt-auto flex flex-col gap-1 pt-4">
        {EMERGENCY_LINES.map((line) => (
          <li key={line.href} className={cn(fonts.mono, "text-qa-urgent-soft")}>
            {line.city}{" "}
            <a
              href={line.href}
              className="text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {line.telephone}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function SectionOverview() {
  return (
    <section className="flex flex-col gap-6 border-t border-qa-line-strong pt-10 pb-12">
      <h2 className={cn(fonts.monoCaps, "text-qa-muted")}>What we will ask about</h2>
      <ol className="grid gap-x-6 gap-y-6 sm:grid-cols-2 md:grid-cols-3">
        {SECTIONS.map((section) => (
          <li key={section.letter} className="flex items-start gap-3.5">
            <span className={cn(fonts.mono, "pt-1 text-qa-signal-contrast")}>{section.letter}</span>
            <span className="flex flex-col gap-0.5">
              <span className={cn(fonts.body16, "font-medium text-qa-ink")}>{section.title}</span>
              <span className={cn(fonts.mono, "text-qa-muted")}>{section.range}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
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
  const titleId = `dm-${question.id}-title`;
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

      {question.urgentWhen && typeof value === "string" && question.urgentWhen.includes(value) && (
        <div role="status">
          <UrgentCallout />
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

      {question.field &&
        (question.field.multiline ? (
          <TextArea
            label={question.field.label}
            maxLength={5000}
            placeholder={question.field.placeholder}
            value={text(fieldKey(question.id))}
            onChange={(event) => onAnswer(fieldKey(question.id), event.target.value)}
          />
        ) : (
          <TextField
            label={question.field.label}
            placeholder={question.field.placeholder}
            maxLength={160}
            value={text(fieldKey(question.id))}
            onChange={(event) => onAnswer(fieldKey(question.id), event.target.value)}
          />
        ))}
    </QuestionBlock>
  );
}

function Submitted({ urgent }: { urgent: boolean }) {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-4 pt-6 pb-14">
        <div className="flex size-16 items-center justify-center bg-qa-signal">
          <Icon name="check-success" />
        </div>
        <div aria-hidden className="h-4" />
        <p className={cn(fonts.monoCaps, "text-qa-signal-contrast")}>Submitted · {PAGE_TITLE}</p>
        <h1 className={cn(fonts.display60, "text-qa-ink")}>Your answers are in.</h1>
        <p className={cn(fonts.body18, "text-qa-muted")}>
          Sketchmonk’s engineering team will review your answers and get in touch to set up a
          technical discovery call.
        </p>
      </div>

      {urgent && <UrgentCallout />}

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
  const { details } = draft;
  const rows: [string, string][] = [
    ["Company", details.companyName],
    ["Industry", details.industry],
    ["Name", details.fullName],
    ["Role / title", details.jobTitle],
    ["Email", details.email],
    ["Phone", details.phone],
    ["Technical contact", details.technicalContact],
    ["Date", details.date],
  ];

  return (
    <div className="hidden text-black print:block">
      <p className={cn(fonts.monoCaps)}>Sketchmonk · {PAGE_TITLE}</p>
      <h1 className="mt-2 text-3xl">Technical Screening Questionnaire</h1>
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
      {STEPS.slice(1).map((step) => (
        <section key={step.id} className="mt-6 break-inside-avoid-page">
          <h2 className="border-b border-black pb-1 text-lg font-medium">
            {step.letter ? `${step.letter} · ` : ""}
            {step.title}
          </h2>
          {step.questions.map((question) => (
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
      ))}
    </div>
  );
}
