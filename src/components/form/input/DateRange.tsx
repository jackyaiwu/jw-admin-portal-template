import { useId } from "react";
import Label from "../Label";
import Input from "./Input";

export interface DateRangeValue {
  start: string;
  end: string;
}

export interface DateRangeProps {
  label: string;
  name?: string;
  value: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
  required?: boolean;
  disabled?: boolean;
}

export default function DateRange({
  label,
  name,
  value,
  onChange,
  required,
  disabled,
}: DateRangeProps) {
  const id = useId();
  const startId = `${id}-start`;
  const endId = `${id}-end`;

  return (
    <fieldset disabled={disabled} className="@container min-w-0 pointer-coarse:[&_input]:min-h-11">
      <legend className="mb-2 text-body-sm font-medium text-ink">
        {label}
      </legend>
      <div className="grid gap-3 @sm:grid-cols-2">
        <div className="min-w-0">
          <Label htmlFor={startId} required={required}>开始日期</Label>
          <Input
            id={startId}
            type="date"
            name={name ? `${name}.start` : undefined}
            value={value.start}
            max={value.end || undefined}
            required={required}
            disabled={disabled}
            onChange={(event) => onChange({ ...value, start: event.target.value })}
          />
        </div>
        <div className="min-w-0">
          <Label htmlFor={endId} required={required}>结束日期</Label>
          <Input
            id={endId}
            type="date"
            name={name ? `${name}.end` : undefined}
            value={value.end}
            min={value.start || undefined}
            required={required}
            disabled={disabled}
            onChange={(event) => onChange({ ...value, end: event.target.value })}
          />
        </div>
      </div>
    </fieldset>
  );
}
