import React, { useId } from "react";

export interface TextAreaProps
  extends Omit<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    "onChange" | "className" | "style"
  > {
  value?: string;
  onChange?: (
    value: string,
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => void;
  success?: boolean;
  error?: boolean;
  hint?: string;
  maxRows?: number;
  ref?: React.Ref<HTMLTextAreaElement>;
}

const BASE_CLASS =
  "textarea-auto-resize w-full rounded-lg border px-3 py-2 text-body shadow-theme-xs placeholder:text-ink-placeholder transition-colors focus:outline-none focus:ring-3";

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

const TextArea: React.FC<TextAreaProps> = ({
  id,
  placeholder = "请输入内容...",
  rows = 3,
  maxRows = 10,
  value,
  onChange,
  disabled = false,
  success = false,
  error = false,
  hint,
  ref,
  "aria-describedby": ariaDescribedBy,
  ...rest
}) => {
  const autoId = useId();
  const textareaId = id ?? autoId;
  const hintId = hint ? `${textareaId}-hint` : undefined;
  const mergedDescribedBy =
    [ariaDescribedBy, hintId].filter(Boolean).join(" ") || undefined;

  const autoResizeStyle: React.CSSProperties = {
    minBlockSize: `${Math.max(1, rows)}lh`,
    maxBlockSize: `${Math.max(rows, maxRows)}lh`,
  };

  return (
    <div>
      <textarea
        ref={ref}
        id={textareaId}
        placeholder={placeholder}
        rows={rows}
        value={value}
        onChange={(e) => onChange?.(e.target.value, e)}
        disabled={disabled}
        aria-invalid={error || undefined}
        aria-describedby={mergedDescribedBy}
        style={autoResizeStyle}
        className={`${BASE_CLASS} ${getStateClass(disabled, error, success)}`}
        {...rest}
      />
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

export default TextArea;
