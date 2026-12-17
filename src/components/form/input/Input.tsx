import React, { useId, useState } from "react";

export interface InputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "className" | "style"
  > {
  success?: boolean;
  error?: boolean;
  hint?: string;
  ref?: React.Ref<HTMLInputElement>;
}

const BASE_CLASS =
  "min-h-9 w-full rounded-lg border appearance-none py-1.5 text-body leading-snug shadow-theme-xs placeholder:text-ink-placeholder transition-colors focus:outline-none focus:ring-3";

function getStateClass(
  disabled: boolean,
  error: boolean,
  success: boolean,
): string {
  if (disabled) {
    return "bg-canvas text-ink-muted border-line opacity-75 cursor-not-allowed";
  }
  if (error) {
    return "bg-surface text-ink border-danger focus:border-danger focus:ring-danger/15";
  }
  if (success) {
    return "bg-surface text-ink border-success focus:border-success focus:ring-success/15";
  }
  return "bg-surface text-ink border-line-strong focus:border-brand-focus focus:ring-brand/15 user-invalid:border-danger user-invalid:focus:border-danger user-invalid:focus:ring-danger/15";
}

function getHintColorClass(error: boolean, success: boolean): string {
  if (error) return "text-danger-ink";
  if (success) return "text-success-ink";
  return "text-ink-muted";
}

const Input: React.FC<InputProps> = ({
  type = "text",
  id,
  disabled = false,
  success = false,
  error = false,
  hint,
  ref,
  "aria-describedby": ariaDescribedBy,
  ...rest
}) => {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const mergedDescribedBy =
    [ariaDescribedBy, hintId].filter(Boolean).join(" ") || undefined;
  const isPasswordField = type === "password";
  const [showPassword, setShowPassword] = useState(false);

  const resolvedType = isPasswordField && showPassword ? "text" : type;
  const paddingClass = isPasswordField ? "pl-3 pr-14" : "px-3";

  return (
    <div>
      <div className="relative">
        <input
          ref={ref}
          type={resolvedType}
          id={inputId}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={mergedDescribedBy}
          {...(isPasswordField
            ? { autoCorrect: "off", autoCapitalize: "none", spellCheck: false }
            : {})}
          className={`${BASE_CLASS} ${paddingClass} ${getStateClass(disabled, error, success)}`}
          {...rest}
        />

        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={disabled}
            aria-label={showPassword ? "隐藏密码" : "显示密码"}
            aria-pressed={showPassword}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex min-h-6 items-center justify-center rounded-md px-2 py-0.5 text-caption font-medium text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 disabled:opacity-50"
          >
            {showPassword ? "隐藏" : "显示"}
          </button>
        )}
      </div>

      {hint && (
        <p
          id={hintId}
          className={`mt-1.5 text-caption ${getHintColorClass(error, success)}`}
        >
          {hint}
        </p>
      )}
    </div>
  );
};

export default Input;
