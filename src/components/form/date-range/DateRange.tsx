import { useId } from "react";
import Input, { type InputProps } from "../input/Input";

export interface DateRangeValue {
  start: string;
  end: string;
}

export interface DateRangeProps extends Pick<InputProps, "id" | "error" | "success" | "hint"> {
  name?: string;
  value: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
  required?: boolean;
  disabled?: boolean;
}

export default function DateRange({
  id,
  name,
  value,
  onChange,
  required,
  disabled,
  error,
  success,
  hint,
}: DateRangeProps) {
  const autoId = useId();
  const startId = id ?? `${autoId}-start`;
  const endId = `${id ?? autoId}-end`;
  const hintId = hint ? `${autoId}-hint` : undefined;
  const hintColor = error
    ? "text-danger-ink"
    : success
      ? "text-success-ink"
      : "text-ink-muted";

  return (
    <fieldset
      disabled={disabled}
      className="@container min-w-0 pointer-coarse:[&_input]:min-h-11"
    >
      <div className="grid gap-3 @sm:grid-cols-2">
        <div className="min-w-0">
          <Input
            id={startId}
            type="date"
            name={name ? `${name}.start` : undefined}
            value={value.start}
            max={value.end || undefined}
            required={required}
            disabled={disabled}
            error={error}
            success={success}
            aria-describedby={hintId}
            onChange={(event) => onChange({ ...value, start: event.target.value })}
          />
        </div>
        <div className="min-w-0">
          <Input
            id={endId}
            type="date"
            name={name ? `${name}.end` : undefined}
            value={value.end}
            min={value.start || undefined}
            required={required}
            disabled={disabled}
            error={error}
            success={success}
            aria-describedby={hintId}
            onChange={(event) => onChange({ ...value, end: event.target.value })}
          />
        </div>
      </div>
      {hint && (
        <p id={hintId} className={`mt-1.5 text-caption ${hintColor}`}>
          {hint}
        </p>
      )}
    </fieldset>
  );
}
