import { useId, type ComponentPropsWithRef } from "react";
import type { InputProps } from "../input/Input";

export type ChoiceInputProps = Omit<
  ComponentPropsWithRef<"input">,
  "className" | "style" | "children" | "type" | "size" | "role"
> & {
  label: string;
} & Pick<InputProps, "error" | "success" | "hint"> & (
  | { type: "checkbox" | "switch" }
  | { type: "radio"; name: string }
);

const switchAttribute = { switch: "" } as const;
const supportsNativeSwitch =
  typeof HTMLInputElement !== "undefined" &&
  "switch" in HTMLInputElement.prototype;

export function ChoiceInput({
  type,
  label,
  id,
  error,
  success,
  hint,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: ChoiceInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const isSwitch = type === "switch";
  const hintId = hint ? `${inputId}-hint` : undefined;
  const describedBy = [ariaDescribedBy, hintId].filter(Boolean).join(" ") || undefined;
  const invalid = error || ariaInvalid;
  const isInvalid = invalid === true || invalid === "true";
  const isSuccess = !isInvalid && success;
  const stateClass = isInvalid && isSwitch
    ? "enabled:outline-1 enabled:outline-danger enabled:focus-visible:outline-2"
    : isSuccess && isSwitch
      ? "enabled:outline-1 enabled:outline-success enabled:focus-visible:outline-2"
      : "focus-visible:outline-brand";
  const hintColor = isInvalid
    ? "text-danger-ink"
    : isSuccess
      ? "text-success-ink"
      : "text-ink-muted";

  return (
    <span className={hint ? "inline-flex max-w-full flex-col" : "contents"}>
      <label
        htmlFor={inputId}
        className="inline-flex min-h-11 min-w-11 max-w-full cursor-pointer items-center gap-2 py-1.5 text-body-sm font-medium text-ink-secondary has-disabled:cursor-not-allowed has-disabled:text-ink-muted"
      >
        <input
          {...props}
          {...(isSwitch ? switchAttribute : {})}
          id={inputId}
          type={isSwitch ? "checkbox" : type}
          role={isSwitch && !supportsNativeSwitch ? "switch" : undefined}
          aria-invalid={invalid}
          data-success={isSuccess || undefined}
          aria-describedby={describedBy}
          className={`${isSwitch ? "form-switch" : "form-choice-input size-4"} shrink-0 cursor-inherit focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 ${stateClass}`}
        />
        <span className="min-w-0 wrap-break-word">{label}</span>
      </label>
      {hint && (
        <span id={hintId} className={`mt-1.5 text-caption ${hintColor}`}>
          {hint}
        </span>
      )}
    </span>
  );
}
