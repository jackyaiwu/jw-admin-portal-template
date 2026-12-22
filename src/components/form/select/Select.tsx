import { useEffect, useId, useRef, useState, type ComponentPropsWithRef } from "react";
import { ChoiceInput } from "../choice/ChoiceInput";

type SingleSelectProps = Omit<
  ComponentPropsWithRef<"select">,
  "className" | "style" | "children" | "multiple" | "size" | "role"
> & { type?: "single" };

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

type MultipleSelectProps = Pick<
  ComponentPropsWithRef<"select">,
  | "id"
  | "name"
  | "disabled"
  | "required"
  | "aria-label"
  | "aria-labelledby"
  | "aria-describedby"
  | "aria-invalid"
> & {
  type: "multiple";
  value: readonly string[];
  onChange: (value: string[]) => void;
};

export type SelectProps = (SingleSelectProps | MultipleSelectProps) & {
  options: readonly SelectOption[];
  success?: boolean;
  error?: boolean;
  hint?: string;
};

const supportsAnchoredPopover =
  typeof HTMLElement !== "undefined" &&
  "showPopover" in HTMLElement.prototype &&
  CSS.supports("position-area", "block-end") &&
  CSS.supports("position-try-fallbacks", "flip-block") &&
  CSS.supports("inline-size", "anchor-size(width)");

export default function Select(props: SelectProps) {
  const autoId = useId();
  const selectId = props.id ?? autoId;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [showRequiredError, setShowRequiredError] = useState(false);
  const canOpen = props.type === "multiple" && !props.disabled;
  const requiresSelection = props.type === "multiple" && Boolean(props.required) && !props.disabled;

  useEffect(() => {
    if (canOpen || !open) return;
    const panel = panelRef.current;
    if (supportsAnchoredPopover && panel?.matches(":popover-open")) {
      panel.hidePopover();
    }
    setOpen(false);
  }, [canOpen, open]);

  useEffect(() => {
    if (supportsAnchoredPopover || !canOpen || !open) return;

    const dismissOutside = (event: Event) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("focusin", dismissOutside);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("focusin", dismissOutside);
    };
  }, [canOpen, open]);

  useEffect(() => {
    if (!requiresSelection) {
      setShowRequiredError(false);
      return;
    }

    const form = triggerRef.current?.form;
    if (!form) return;

    const handleReset = (event: Event) => {
      queueMicrotask(() => {
        if (!event.defaultPrevented && triggerRef.current?.form === form) {
          setShowRequiredError(false);
        }
      });
    };
    form.addEventListener("reset", handleReset);
    return () => form.removeEventListener("reset", handleReset);
  }, [requiresSelection]);

  const missingSelection = props.type === "multiple" && requiresSelection &&
    !props.options.some(({ value, disabled }) => !disabled && props.value.includes(value));
  const requiredError = showRequiredError && missingSelection;
  const fieldHint = requiredError && !(props.error && props.hint)
    ? "请至少选择一项"
    : props.hint;
  const hintId = fieldHint ? `${selectId}-hint` : undefined;
  const ariaInvalid = props.error || requiredError || props["aria-invalid"];
  const isInvalid = ariaInvalid === true || ariaInvalid === "true";
  const isSuccess = props.success && !isInvalid;
  const validationAttributes = {
    "aria-invalid": ariaInvalid,
    "data-success": isSuccess || undefined,
  };
  const hintColor = isInvalid
    ? "text-danger-ink"
    : isSuccess
      ? "text-success-ink"
      : "text-ink-muted";
  const describedBy = [props["aria-describedby"], hintId].filter(Boolean).join(" ") || undefined;
  const hintMessage = fieldHint && (
    <p id={hintId} className={`mt-1.5 text-caption ${hintColor}`}>
      {fieldHint}
    </p>
  );

  if (props.type !== "multiple") {
    const { id, type, options, success, error, hint, ...selectProps } = props;
    return (
      <div className="min-w-0">
        <div className="relative grid">
          <select
            {...selectProps}
            {...validationAttributes}
            id={selectId}
            aria-describedby={describedBy}
            className="form-select form-picker-control appearance-none"
          >
            {options.map(({ value, label, disabled }) => (
              <option key={value} value={value} disabled={disabled}>{label}</option>
            ))}
          </select>
          <span className="form-picker-chevron" aria-hidden="true" />
        </div>
        {hintMessage}
      </div>
    );
  }

  const {
    options,
    value,
    onChange,
    name,
    disabled,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
  } = props;
  const panelId = `${autoId}-options`;
  const summaryId = `${autoId}-summary`;
  const requiredId = requiresSelection ? `${autoId}-required` : undefined;
  const selected = new Set(value);
  const summary = options
    .filter((option) => selected.has(option.value))
    .map((option) => option.label)
    .join("、");

  return (
    <div
      ref={rootRef}
      className="min-w-0"
      onKeyDown={(event) => {
        if (supportsAnchoredPopover || !open || event.key !== "Escape") return;
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }}
    >
      <button
        ref={triggerRef}
        {...validationAttributes}
        id={selectId}
        type="button"
        className="form-picker-control relative flex items-center text-start"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={[describedBy, summaryId, requiredId].filter(Boolean).join(" ")}
        aria-controls={panelId}
        aria-expanded={open && canOpen}
        popoverTarget={supportsAnchoredPopover ? panelId : undefined}
        onClick={supportsAnchoredPopover ? undefined : () => setOpen((current) => !current)}
      >
        <span id={summaryId} className={`truncate ${summary ? "" : "text-ink-muted"}`}>
          {summary || "请选择"}
        </span>
        <span className="form-picker-chevron" aria-hidden="true" />
      </button>
      {requiresSelection && (
        <>
          <span id={requiredId} className="sr-only">必填</span>
          {/* Native validation checks the group and forwards focus to its trigger. */}
          <input
            type="checkbox"
            className="sr-only pointer-events-none"
            tabIndex={-1}
            aria-hidden="true"
            required
            disabled={!missingSelection}
            onInvalid={(event) => {
              const validationField = event.currentTarget;
              requestAnimationFrame(() => {
                if (document.activeElement === validationField) {
                  setShowRequiredError(true);
                  triggerRef.current?.focus();
                }
              });
            }}
          />
        </>
      )}
      {hintMessage}
      <div
        ref={panelRef}
        id={panelId}
        className="form-multiselect-panel max-h-64 overflow-y-auto overscroll-contain rounded-lg border border-line bg-surface p-1 shadow-theme-md"
        popover={supportsAnchoredPopover ? "auto" : undefined}
        onToggle={supportsAnchoredPopover ? (event) => setOpen(event.newState === "open") : undefined}
        hidden={disabled || (!supportsAnchoredPopover && !open)}
      >
        <fieldset className="min-w-0 space-y-0.5" disabled={disabled}>
          <legend className="sr-only">选项</legend>
          {options.map((option) => {
            const checked = selected.has(option.value);
            return (
              <div
                key={option.value}
                className={`rounded-md border [&_label]:w-full [&_label]:px-2.5 ${
                  checked && !option.disabled
                    ? "border-brand-border bg-brand-soft [&_label]:text-brand-ink"
                    : "border-transparent has-[:enabled]:hover:bg-surface-muted"
                }`}
              >
                <ChoiceInput
                  type="checkbox"
                  label={option.label}
                  name={name}
                  value={option.value}
                  checked={checked}
                  disabled={option.disabled}
                  ref={(input) => {
                    // Keep native form reset aligned with the controlled value.
                    if (input) input.defaultChecked = checked;
                  }}
                  onChange={(event) => onChange(
                    event.target.checked
                      ? [...selected, option.value]
                      : value.filter((current) => current !== option.value),
                  )}
                />
              </div>
            );
          })}
          {options.length === 0 && (
            <p className="px-2.5 py-2 text-body-sm text-ink-muted">暂无选项</p>
          )}
        </fieldset>
      </div>
    </div>
  );
}
