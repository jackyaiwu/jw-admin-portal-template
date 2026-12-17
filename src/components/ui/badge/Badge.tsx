import type React from "react";

export type BadgeVariant = "light" | "outline";
export type BadgeColor =
  | "primary"
  | "neutral"
  | "success"
  | "warning"
  | "error";

export interface BadgeProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "className" | "style"> {
  variant?: BadgeVariant;
  color?: BadgeColor;
  ref?: React.Ref<HTMLSpanElement>;
}

const BASE_CLASS =
  "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-caption font-medium whitespace-nowrap";

const VARIANT_STYLES: Record<BadgeVariant, Record<BadgeColor, string>> = {
  light: {
    primary: "bg-brand-soft text-brand-ink ring-1 ring-inset ring-brand-border",
    neutral: "bg-surface-muted text-ink-secondary ring-1 ring-inset ring-line",
    success:
      "bg-success-soft text-success-ink ring-1 ring-inset ring-success-border",
    warning:
      "bg-warning-soft text-warning-ink ring-1 ring-inset ring-warning-border",
    error:
      "bg-danger-soft text-danger-ink ring-1 ring-inset ring-danger-border",
  },
  outline: {
    primary: "bg-surface text-brand-ink ring-1 ring-inset ring-brand-border",
    neutral: "bg-surface text-ink-secondary ring-1 ring-inset ring-line",
    success:
      "bg-surface text-success-ink ring-1 ring-inset ring-success-border",
    warning:
      "bg-surface text-warning-ink ring-1 ring-inset ring-warning-border",
    error: "bg-surface text-danger-ink ring-1 ring-inset ring-danger-border",
  },
};

const Badge: React.FC<BadgeProps> = ({
  variant = "light",
  color = "primary",
  children,
  ref,
  ...rest
}) => {
  return (
    <span
      ref={ref}
      className={`${BASE_CLASS} ${VARIANT_STYLES[variant][color]}`}
      {...rest}
    >
      {children}
    </span>
  );
};

export default Badge;
