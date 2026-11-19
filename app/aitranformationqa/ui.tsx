// Presentational pieces of the questionnaire, built from the "Form ·
// Components V3" frame in Figma. State lives in questionnaire.tsx.

import Image from "next/image";
import Link from "next/link";
import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  OTHER_OPTION,
  type Question,
  type Role,
} from "./questions";

// Type styles from the design system (SM/…)
export const fonts = {
  monoCaps: "font-mono text-[11px] font-medium uppercase leading-[14px] tracking-[0.12em]",
  mono: "font-mono text-xs leading-4",
  label: "text-[11px] font-semibold uppercase leading-[14px] tracking-[0.14em]",
  button: "text-[13px] font-semibold uppercase leading-4 tracking-[0.16em]",
  body14: "text-sm leading-[22px]",
  body16: "text-base leading-6",
  body18: "text-lg leading-7",
  title22: "text-[22px] font-medium leading-[30px] tracking-[-0.01em]",
  heading28: "text-[22px] leading-[30px] tracking-[-0.015em] sm:text-[28px] sm:leading-[34px]",
  display60:
    "text-[40px] leading-[44px] tracking-[-0.025em] sm:text-[60px] sm:leading-[64px]",
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-qa-signal-contrast";

const ICON_SIZES = {
  "arrow-left-ink": 16,
  "arrow-left-white": 16,
  "arrow-right-ink": 16,
  "arrow-right-white": 16,
  calendar: 20,
  "check-ink": 24,
  "check-muted": 14,
  "check-success": 32,
  "checkbox-check": 16,
  close: 18,
  error: 16,
  file: 20,
  info: 18,
  radio: 24,
  "radio-selected": 24,
  "step-complete": 16,
  upload: 24,
} as const;

export type IconName = keyof typeof ICON_SIZES;

export function Icon({
  name,
  size = ICON_SIZES[name],
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={`/media/questionnaire/${name}.svg`}
      alt=""
      aria-hidden
      width={ICON_SIZES[name]}
      height={ICON_SIZES[name]}
      unoptimized
      className={cn("block shrink-0", className)}
      style={{ width: size, height: size }}
    />
  );
}

// ---------------------------------------------------------------------------
// Button

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  variant?: ButtonVariant;
  iconLeft?: boolean;
  iconRight?: boolean;
  className?: string;
  children: ReactNode;
} & (
  | ({ href: string } & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">)
  | ({ href?: undefined } & Omit<React.ComponentProps<"button">, "className" | "children">)
);

export function QaButton({
  variant = "primary",
  iconLeft = false,
  iconRight = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const ink = variant === "primary" ? "white" : "ink";
  const classes = cn(
    "inline-flex shrink-0 items-center gap-3 py-4 transition-colors disabled:cursor-not-allowed disabled:opacity-50",
    fonts.button,
    focusRing,
    variant === "primary" && "bg-qa-ink px-6 text-qa-surface hover:bg-qa-ink/88",
    variant === "secondary" &&
      "border border-qa-ink px-6 text-qa-ink hover:bg-qa-signal-subtle",
    variant === "ghost" && "px-1 text-qa-ink hover:text-qa-signal-contrast",
    className,
  );
  const content = (
    <>
      {iconLeft && <Icon name={`arrow-left-${ink}`} />}
      <span>{children}</span>
      {iconRight && <Icon name={`arrow-right-${ink}`} />}
    </>
  );

  if (props.href !== undefined) {
    return (
      <Link {...props} className={classes}>
        {content}
      </Link>
    );
  }

  const { type: buttonType = "button", ...buttonProps } = props as React.ComponentProps<"button">;
  return (
    <button {...buttonProps} type={buttonType} className={classes}>
      {content}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Fields

const fieldBox =
  "w-full border bg-qa-surface text-qa-ink transition-[border-color,box-shadow] placeholder:text-qa-faint focus:border-qa-ink focus:shadow-[0_0_0_3px_var(--color-qa-signal)] focus:outline-none";

function FieldMessage({ id, error, helper }: { id: string; error?: string; helper?: string }) {
  if (error) {
    return (
      <p id={id} className={cn("flex w-full items-start gap-2 text-qa-danger", fonts.body14)}>
        <Icon name="error" className="mt-[3px]" />
        <span>{error}</span>
      </p>
    );
  }
  if (helper) {
    return (
      <p id={id} className={cn("w-full text-qa-muted", fonts.body14)}>
        {helper}
      </p>
    );
  }
  return null;
}

export function TextField({
  label,
  error,
  helper,
  trailing,
  className,
  ...inputProps
}: {
  label: string;
  error?: string;
  helper?: string;
  trailing?: ReactNode;
  className?: string;
} & Omit<React.ComponentProps<"input">, "className">) {
  const id = useId();
  const messageId = `${id}-message`;

  return (
    <div className={cn("flex min-w-0 flex-1 flex-col items-start gap-2", className)}>
      <label htmlFor={id} className={cn(fonts.label, error ? "text-qa-danger" : "text-qa-muted")}>
        {label}
      </label>
      <div className="relative w-full">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || helper ? messageId : undefined}
          className={cn(
            fieldBox,
            fonts.body16,
            "h-[52px] px-4",
            trailing && "pr-12",
            error ? "border-qa-danger" : "border-qa-field hover:border-qa-faint",
          )}
          {...inputProps}
        />
        {trailing && (
          <div className="absolute inset-y-0 right-4 flex items-center">{trailing}</div>
        )}
      </div>
      <FieldMessage id={messageId} error={error} helper={helper} />
    </div>
  );
}

export function TextArea({
  label,
  showLabel = true,
  className,
  ...textareaProps
}: {
  label: string;
  showLabel?: boolean;
  className?: string;
} & Omit<React.ComponentProps<"textarea">, "className">) {
  const id = useId();

  return (
    <div className={cn("flex w-full flex-col items-start gap-2", className)}>
      <label htmlFor={id} className={cn(fonts.label, "text-qa-muted", !showLabel && "sr-only")}>
        {label}
      </label>
      <textarea
        id={id}
        className={cn(
          fieldBox,
          fonts.body16,
          "min-h-[168px] resize-y border-qa-field px-4 py-3.5 hover:border-qa-faint",
        )}
        {...textareaProps}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Question layout

export function QuestionBlock({
  meta,
  title,
  helper,
  titleId,
  children,
  className,
}: {
  meta: string;
  title: string;
  helper?: string;
  titleId?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-labelledby={titleId}
      className={cn("flex flex-col gap-6 border-t border-qa-line-strong pt-10 pb-12", className)}
    >
      <div className="flex flex-col gap-2">
        <p className={cn(fonts.monoCaps, "text-qa-signal-contrast")}>{meta}</p>
        <h3 id={titleId} className={cn(fonts.title22, "text-qa-ink")}>
          {title}
        </h3>
        {helper && <p className={cn(fonts.body16, "text-qa-muted")}>{helper}</p>}
      </div>
      {children}
    </section>
  );
}

const GRID_COLUMNS = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-4",
} as const;

const OTHER_SPAN = {
  full: "col-span-full",
  2: "sm:col-span-2",
  1: "",
} as const;

// Tiles share hairlines: the grid draws the top + left stroke and every tile
// draws its own right + bottom stroke.
const tileGrid = "grid border-t border-l border-qa-line";

function tileClasses(selected: boolean) {
  return cn(
    "border-r border-b transition-colors",
    selected
      ? "border-qa-signal-line bg-qa-signal-subtle"
      : "border-qa-line bg-qa-tile hover:bg-qa-paper",
  );
}

const tileFocus =
  "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-2 has-[input:focus-visible]:outline-qa-signal-contrast";

function CheckboxControl({ checked }: { checked: boolean }) {
  return (
    <span aria-hidden className="relative block size-6 shrink-0">
      <span
        className={cn(
          "absolute top-[3px] left-[3px] size-[18px] border-[1.5px]",
          checked ? "border-qa-ink bg-qa-ink" : "border-qa-muted bg-qa-surface",
        )}
      />
      {checked && <Icon name="checkbox-check" className="absolute top-1 left-1" />}
    </span>
  );
}

function RadioControl({ checked }: { checked: boolean }) {
  return <Icon name={checked ? "radio-selected" : "radio"} />;
}

export function OptionGrid({
  question,
  value,
  otherText,
  onChange,
  onOtherTextChange,
  labelledBy,
}: {
  question: Question;
  value: string | string[] | undefined;
  otherText?: string;
  onChange: (value: string | string[]) => void;
  onOtherTextChange?: (text: string) => void;
  labelledBy?: string;
}) {
  const multi = question.kind === "multi";
  const selected = multi ? (Array.isArray(value) ? value : []) : value;
  const name = useId();
  const otherInputId = useId();
  const isChecked = (option: string) =>
    multi ? (selected as string[]).includes(option) : selected === option;

  const toggle = (option: string) => {
    if (!multi) {
      onChange(option);
      return;
    }
    const current = selected as string[];
    onChange(
      current.includes(option) ? current.filter((item) => item !== option) : [...current, option],
    );
  };

  return (
    <div
      role={multi ? "group" : "radiogroup"}
      aria-labelledby={labelledBy}
      className={cn(tileGrid, GRID_COLUMNS[question.columns ?? 2])}
    >
      {question.options?.map((option) => {
        const checked = isChecked(option);
        return (
          <label
            key={option}
            className={cn(
              "flex min-h-16 cursor-pointer items-start gap-3.5 p-5",
              tileClasses(checked),
              tileFocus,
            )}
          >
            <input
              type={multi ? "checkbox" : "radio"}
              name={name}
              className="sr-only"
              checked={checked}
              onChange={() => toggle(option)}
            />
            {multi ? <CheckboxControl checked={checked} /> : <RadioControl checked={checked} />}
            <span className={cn(fonts.body16, "min-w-0 flex-1 text-qa-ink")}>{option}</span>
          </label>
        );
      })}
      {question.other && (
        <div
          className={cn(
            "flex items-center gap-3.5 p-5",
            tileClasses(isChecked(OTHER_OPTION)),
            tileFocus,
            OTHER_SPAN[question.other],
          )}
        >
          <label className="flex shrink-0 cursor-pointer items-center gap-3.5">
            <input
              type="checkbox"
              className="sr-only"
              checked={isChecked(OTHER_OPTION)}
              onChange={() => toggle(OTHER_OPTION)}
            />
            <CheckboxControl checked={isChecked(OTHER_OPTION)} />
            <span className={cn(fonts.body16, "text-qa-ink")}>Other:</span>
          </label>
          <label htmlFor={otherInputId} className="sr-only">
            Other, please specify
          </label>
          <input
            id={otherInputId}
            type="text"
            value={otherText ?? ""}
            maxLength={500}
            placeholder="Please specify"
            onChange={(event) => {
              onOtherTextChange?.(event.target.value);
              // Typing an answer ticks the tile, so it isn't lost
              if (event.target.value.trim() && !isChecked(OTHER_OPTION)) toggle(OTHER_OPTION);
            }}
            className={cn(
              fonts.body16,
              "min-w-0 flex-1 border-b border-qa-line-strong bg-transparent pt-0.5 pb-1.5 text-qa-ink placeholder:text-qa-faint focus:border-qa-ink focus:outline-none",
            )}
          />
        </div>
      )}
    </div>
  );
}

export function SegmentRow({
  question,
  value,
  onChange,
  labelledBy,
}: {
  question: Question;
  value: string | undefined;
  onChange: (value: string) => void;
  labelledBy?: string;
}) {
  const name = useId();

  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      className={cn(tileGrid, "grid-cols-2 sm:grid-cols-5")}
    >
      {question.options?.map((option) => {
        const checked = value === option;
        return (
          <label
            key={option}
            className={cn(
              "relative flex h-16 cursor-pointer items-center justify-center px-3 text-center text-qa-ink",
              fonts.body16,
              tileClasses(checked),
              tileFocus,
              checked && "font-medium shadow-[inset_0_-2px_0_0_var(--color-qa-signal-contrast)]",
            )}
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={checked}
              onChange={() => onChange(option)}
            />
            {option}
          </label>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Roles

export function OwnerTag({ role, label }: { role: Role; label: string }) {
  const business = role === "business";
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 px-2 py-1",
        fonts.monoCaps,
        business ? "bg-qa-signal-subtle text-qa-signal-contrast" : "bg-qa-amber-soft text-qa-amber-ink",
      )}
    >
      <span aria-hidden className={cn("size-1.5", business ? "bg-qa-signal-contrast" : "bg-qa-amber")} />
      {label}
    </span>
  );
}

export function RoleTile({
  name,
  checked,
  title,
  meta,
  description,
  onSelect,
}: {
  name: string;
  checked: boolean;
  title: string;
  meta: string;
  description: string;
  onSelect: () => void;
}) {
  return (
    <label
      className={cn("flex cursor-pointer flex-col gap-2.5 p-5", tileClasses(checked), tileFocus)}
    >
      <input type="radio" name={name} className="sr-only" checked={checked} onChange={onSelect} />
      <span className="flex items-center justify-between gap-3">
        <RadioControl checked={checked} />
        <span className={cn(fonts.mono, checked ? "text-qa-signal-contrast" : "text-qa-faint")}>
          {meta}
        </span>
      </span>
      <span className={cn(fonts.body16, "font-medium text-qa-ink")}>{title}</span>
      <span className={cn(fonts.body14, "text-qa-muted")}>{description}</span>
    </label>
  );
}

type PreviewRow = { title: string; range: string };

export function RolePreview({
  youAnswer,
  otherHeading,
  otherAnswers,
  note,
}: {
  youAnswer: PreviewRow[];
  otherHeading: string;
  otherAnswers: PreviewRow[];
  note: string;
}) {
  const column = (heading: string, rows: PreviewRow[], muted: boolean, footer?: string) => (
    <div
      className={cn(
        "flex flex-1 flex-col gap-1 border-r border-b border-qa-line px-5 py-[18px]",
        muted ? "bg-qa-paper" : "bg-qa-surface",
      )}
    >
      <p className={cn(fonts.monoCaps, muted ? "text-qa-muted" : "text-qa-ink")}>{heading}</p>
      {rows.map((row) => (
        <div key={row.title} className="flex items-start gap-3 border-b border-qa-line py-2.5">
          <p className={cn(fonts.body14, "min-w-0 flex-1", muted ? "text-qa-muted" : "text-qa-ink")}>
            {row.title}
          </p>
          <p className={cn(fonts.mono, "shrink-0 text-qa-faint")}>{row.range}</p>
        </div>
      ))}
      {footer && <p className={cn(fonts.mono, "pt-2 text-qa-signal-contrast")}>{footer}</p>}
    </div>
  );

  return (
    <div className="flex flex-col border-t border-l border-qa-line md:flex-row">
      {column("You’ll answer", youAnswer, false)}
      {column(otherHeading, otherAnswers, true, note)}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Rail

export type StepStatus = "complete" | "current" | "upcoming";

export function StepperItem({
  index,
  title,
  meta,
  status,
  onSelect,
}: {
  index: string;
  title: string;
  meta: string;
  status: StepStatus;
  onSelect?: () => void;
}) {
  const current = status === "current";
  const upcoming = status === "upcoming";
  const content = (
    <>
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center border",
          fonts.mono,
          current
            ? "border-qa-ink bg-qa-ink text-qa-surface"
            : "border-qa-line-strong bg-qa-surface",
          status === "complete" && "text-qa-ink",
          upcoming && "text-qa-faint",
        )}
      >
        {index}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 text-left">
        <span
          className={cn(
            fonts.body16,
            current ? "font-medium text-qa-ink" : upcoming ? "text-qa-muted" : "text-qa-ink",
          )}
        >
          {title}
        </span>
        <span className={cn(fonts.mono, current ? "text-qa-signal-contrast" : "text-qa-faint")}>
          {meta}
        </span>
      </span>
      {current && <Icon name="arrow-right-ink" />}
      {status === "complete" && <Icon name="step-complete" />}
    </>
  );
  const classes = cn(
    "flex w-full items-center gap-3.5 border-b p-4",
    current ? "border-qa-signal-line bg-qa-signal-subtle" : "border-qa-line bg-qa-tile",
  );

  if (onSelect && !current) {
    return (
      <li>
        <button type="button" onClick={onSelect} className={cn(classes, focusRing, "hover:bg-qa-paper")}>
          {content}
        </button>
      </li>
    );
  }

  return (
    <li aria-current={current ? "step" : undefined} className={classes}>
      {content}
    </li>
  );
}

export function RailNote({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex flex-col gap-2.5 border border-qa-line-strong p-5">
      <p className={cn(fonts.body16, "flex items-center gap-2 font-medium text-qa-ink")}>
        <Icon name="info" />
        {title}
      </p>
      <p className={cn(fonts.body14, "text-qa-muted")}>{body}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Files

export function Dropzone({
  onFiles,
  accept,
}: {
  onFiles: (files: File[]) => void;
  accept: string;
}) {
  const id = useId();

  return (
    <label
      htmlFor={id}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        onFiles(Array.from(event.dataTransfer.files));
      }}
      className={cn(
        "flex w-full cursor-pointer flex-col items-center gap-2.5 border border-dashed border-qa-line-strong bg-qa-tile px-6 py-10 text-center transition-colors hover:bg-qa-paper",
        "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-qa-signal-contrast",
      )}
    >
      <input
        id={id}
        type="file"
        multiple
        accept={accept}
        className="sr-only"
        onChange={(event) => {
          onFiles(Array.from(event.target.files ?? []));
          event.target.value = "";
        }}
      />
      <Icon name="upload" />
      <span className={cn(fonts.body16, "font-medium text-qa-ink")}>
        Drag files here, or{" "}
        <span className="text-qa-signal-contrast underline">browse</span>
      </span>
      <span className={cn(fonts.mono, "text-qa-muted")}>PDF, Word, Excel, images or ZIP</span>
    </label>
  );
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AttachedFile({ file, onRemove }: { file: File; onRemove: () => void }) {
  return (
    <div className="flex w-full items-center gap-3 border border-qa-line-strong bg-qa-surface py-3 pr-3 pl-4">
      <Icon name="file" />
      <p className={cn(fonts.body14, "min-w-0 flex-1 truncate text-qa-ink")}>{file.name}</p>
      <p className={cn(fonts.mono, "shrink-0 text-qa-muted")}>{formatBytes(file.size)}</p>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${file.name}`}
        className={cn("shrink-0 p-0.5 hover:bg-qa-paper", focusRing)}
      >
        <Icon name="close" />
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Submitted screen

export function PartStatusRow({
  role,
  tag,
  title,
  meta,
  action,
  done,
}: {
  role: Role;
  tag: string;
  title: string;
  meta: string;
  action?: ReactNode;
  done: boolean;
}) {
  return (
    <div className="flex items-center gap-3.5 border-b border-qa-line bg-qa-tile py-4 pr-3 pl-[18px]">
      <OwnerTag role={role} label={tag} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className={cn(fonts.body16, "font-medium text-qa-ink")}>{title}</p>
        <p className={cn(fonts.mono, "break-words text-qa-muted")}>{meta}</p>
      </div>
      {done && <Icon name="check-ink" size={18} />}
      {action}
    </div>
  );
}

export function NextStepTile({ index, title, body }: { index: string; title: string; body: string }) {
  return (
    <div className="flex flex-1 flex-col gap-2 border-r border-b border-qa-line bg-qa-tile p-5">
      <p className={cn(fonts.mono, "text-qa-faint")}>{index}</p>
      <div aria-hidden className="h-12" />
      <p className={cn(fonts.body18, "text-qa-ink")}>{title}</p>
      <p className={cn(fonts.body14, "text-qa-muted")}>{body}</p>
    </div>
  );
}
