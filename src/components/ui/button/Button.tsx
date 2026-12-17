import type React from "react";

export type ButtonVariant = "primary" | "outline" | "danger";
export type ButtonType = "button" | "submit" | "reset";

export interface ButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "style" | "type"
  > {
  variant?: ButtonVariant;
  type?: ButtonType;
  ref?: React.Ref<HTMLButtonElement>;
}

const BASE_CLASS =
  "inline-flex min-h-9 items-center justify-center rounded-lg px-3.5 py-1.5 text-body leading-snug transition-colors focus-visible:outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white font-semibold shadow-theme-xs hover:bg-brand-hover focus-visible:ring-brand/25",
  outline:
    "bg-surface text-ink-secondary font-medium ring-1 ring-inset ring-line-strong hover:bg-canvas focus-visible:ring-brand/15",
  danger:
    "bg-danger text-white font-semibold shadow-theme-xs hover:bg-danger-hover focus-visible:ring-danger/20",
};

const Button: React.FC<ButtonProps> = ({
  children,
  type = "button",
  variant = "primary",
  disabled = false,
  ref,
  ...rest
}) => {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={`${BASE_CLASS} ${VARIANT_CLASSES[variant]}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
