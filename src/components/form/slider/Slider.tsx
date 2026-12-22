import { useId, type AriaAttributes } from "react";
import type { InputProps } from "../input/Input";

export type SliderProps = Pick<
  InputProps,
  | "id"
  | "name"
  | "form"
  | "onChange"
  | "onBlur"
  | "disabled"
  | "error"
  | "success"
  | "hint"
  | "ref"
> & AriaAttributes & {
  min?: number;
  max?: number;
  step?: number | "any";
  value?: number;
  defaultValue?: number;
};

export default function Slider({
  id,
  error,
  success,
  hint,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: SliderProps) {
  const autoId = useId();
  const sliderId = id ?? autoId;
  const hintId = hint ? `${sliderId}-hint` : undefined;
  const describedBy = [ariaDescribedBy, hintId].filter(Boolean).join(" ") || undefined;
  const invalid = error || ariaInvalid;
  const isInvalid = invalid === true || invalid === "true";
  const isSuccess = success && !isInvalid;
  const stateClass = isInvalid
    ? "focus-visible:outline-danger"
    : isSuccess
      ? "focus-visible:outline-success-ink"
      : "focus-visible:outline-brand";
  const hintColor = isInvalid
    ? "text-danger-ink"
    : isSuccess
      ? "text-success-ink"
      : "text-ink-muted";

  return (
    <div className="min-w-0">
      <input
        {...props}
        id={sliderId}
        type="range"
        aria-invalid={invalid}
        data-success={isSuccess || undefined}
        aria-describedby={describedBy}
        className={`form-slider block min-h-9 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-75 pointer-coarse:min-h-11 ${stateClass}`}
      />
      {hint && (
        <p id={hintId} className={`mt-1.5 text-caption ${hintColor}`}>
          {hint}
        </p>
      )}
    </div>
  );
}
