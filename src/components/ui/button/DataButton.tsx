import type React from "react";

export type DataButtonColor =
  | "primary"
  | "neutral"
  | "success"
  | "warning"
  | "error";

export interface DataButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "style" | "type"
  > {
  color?: DataButtonColor;
  ref?: React.Ref<HTMLButtonElement>;
}

const BASE_CLASS =
  "inline-flex items-center justify-center rounded-lg border px-2.5 py-1 text-caption font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/20 disabled:cursor-not-allowed disabled:opacity-50";

const COLOR_CLASSES: Record<DataButtonColor, string> = {
  primary:
    "border-brand-border bg-brand-soft text-brand-ink hover:bg-brand-soft-hover",
  neutral:
    "border-line bg-surface-muted text-ink-secondary hover:bg-surface-emphasis",
  success:
    "border-success-border bg-success-soft text-success-ink hover:bg-success-soft-hover",
  warning:
    "border-warning-border bg-warning-soft text-warning-ink hover:bg-warning-soft-hover",
  error:
    "border-danger-border bg-danger-soft text-danger-ink hover:bg-danger-soft-hover",
};

const DataButton: React.FC<DataButtonProps> = ({
  children,
  color = "primary",
  disabled = false,
  ref,
  ...rest
}) => {
  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      className={`${BASE_CLASS} ${COLOR_CLASSES[color]}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default DataButton;
