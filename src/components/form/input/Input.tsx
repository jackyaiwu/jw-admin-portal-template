import React, { useId, useState } from "react";
import dateIcon from "./date.svg?inline";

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

const DATE_ICON_STYLE = { "--form-date-icon": `url("${dateIcon}")` } as React.CSSProperties;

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
  onClick,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...rest
}) => {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const mergedDescribedBy =
    [ariaDescribedBy, hintId].filter(Boolean).join(" ") || undefined;
  const isPasswordField = type === "password";
  const isDateField = type === "date";
  const [showPassword, setShowPassword] = useState(false);

  const resolvedType = isPasswordField && showPassword ? "text" : type;
  const invalid = error || ariaInvalid;
  const isInvalid = invalid === true || invalid === "true";
  const isSuccess = success && !isInvalid;

  const handleDateClick: React.MouseEventHandler<HTMLInputElement> = (event) => {
    onClick?.(event);

    const input = event.currentTarget;
    if (event.defaultPrevented || input.disabled || input.readOnly) return;

    try {
      input.showPicker?.();
    } catch (error) {
      // Synthetic clicks or embedded pages may lack permission to open the picker.
      if (!(error instanceof DOMException)) throw error;
    }
  };

  return (
    <div>
      <div className="relative grid">
        <input
          ref={ref}
          type={resolvedType}
          id={inputId}
          disabled={disabled}
          onClick={isDateField ? handleDateClick : onClick}
          aria-invalid={invalid}
          data-success={isSuccess || undefined}
          aria-describedby={mergedDescribedBy}
          {...(isPasswordField
            ? { autoCorrect: "off", autoCapitalize: "none", spellCheck: false }
            : {})}
          className={`form-control appearance-none${isPasswordField ? " pe-14" : ""}`}
          {...rest}
        />

        {isDateField && (
          <span className="form-date-icon" style={DATE_ICON_STYLE} aria-hidden="true" />
        )}

        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={disabled}
            aria-label={showPassword ? "隐藏密码" : "显示密码"}
            aria-pressed={showPassword}
            className="absolute end-1.5 top-1/2 -translate-y-1/2 inline-flex min-h-6 items-center justify-center rounded-md px-2 py-0.5 text-caption font-medium text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 disabled:opacity-50"
          >
            {showPassword ? "隐藏" : "显示"}
          </button>
        )}
      </div>

      {hint && (
        <p
          id={hintId}
          className={`mt-1.5 text-caption ${getHintColorClass(isInvalid, isSuccess)}`}
        >
          {hint}
        </p>
      )}
    </div>
  );
};

export default Input;
