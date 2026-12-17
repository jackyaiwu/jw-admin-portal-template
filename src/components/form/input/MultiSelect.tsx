import { useEffect, useId, useRef, useState } from "react";
import Label from "../Label";
import { Checkbox } from "./ChoiceInput";

export interface MultiSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface MultiSelectProps {
  label: string;
  options: readonly MultiSelectOption[];
  value: readonly string[];
  onChange: (value: string[]) => void;
  name?: string;
  disabled?: boolean;
}

const supportsAnchoredPopover =
  typeof HTMLElement !== "undefined" &&
  "showPopover" in HTMLElement.prototype &&
  CSS.supports("position-area", "block-end") &&
  CSS.supports("position-try-fallbacks", "flip-block") &&
  CSS.supports("inline-size", "anchor-size(width)");

export default function MultiSelect({
  label,
  options,
  value,
  onChange,
  name,
  disabled,
}: MultiSelectProps) {
  const id = useId();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-options`;
  const summaryId = `${id}-summary`;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const selected = new Set(value);
  const summary = options
    .filter((option) => selected.has(option.value))
    .map((option) => option.label)
    .join("、");

  useEffect(() => {
    if (!disabled || !open) return;
    const panel = panelRef.current;
    if (supportsAnchoredPopover && panel?.matches(":popover-open")) {
      panel.hidePopover();
    }
    setOpen(false);
  }, [disabled, open]);

  useEffect(() => {
    if (supportsAnchoredPopover || !open) return;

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
  }, [open]);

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
      <Label id={id} htmlFor={triggerId}>{label}</Label>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        className="form-picker-control relative flex items-center text-start"
        disabled={disabled}
        aria-labelledby={`${id} ${summaryId}`}
        aria-controls={panelId}
        aria-expanded={open && !disabled}
        popoverTarget={supportsAnchoredPopover ? panelId : undefined}
        onClick={supportsAnchoredPopover ? undefined : () => setOpen((current) => !current)}
      >
        <span id={summaryId} className={`truncate ${summary ? "" : "text-ink-muted"}`}>
          {summary || "请选择"}
        </span>
        <span className="form-picker-chevron" aria-hidden="true" />
      </button>
      <div
        ref={panelRef}
        id={panelId}
        className="form-multiselect-panel max-h-64 overflow-y-auto overscroll-contain rounded-lg border border-line bg-surface p-1 shadow-theme-md"
        popover={supportsAnchoredPopover ? "auto" : undefined}
        onToggle={supportsAnchoredPopover ? (event) => setOpen(event.newState === "open") : undefined}
        hidden={disabled || (!supportsAnchoredPopover && !open)}
      >
        <fieldset className="min-w-0 space-y-0.5" disabled={disabled}>
          <legend className="sr-only">{label}</legend>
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
                <Checkbox
                  label={option.label}
                  name={name}
                  value={option.value}
                  checked={checked}
                  disabled={option.disabled}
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
