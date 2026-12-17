import type React from "react";

export interface LabelProps
  extends Omit<
    React.LabelHTMLAttributes<HTMLLabelElement>,
    "className" | "style"
  > {
  required?: boolean;
  ref?: React.Ref<HTMLLabelElement>;
}

const Label: React.FC<LabelProps> = ({
  htmlFor,
  children,
  required = false,
  ref,
  ...rest
}) => {
  return (
    <label
      ref={ref}
      htmlFor={htmlFor}
      className="mb-1.5 block text-body-sm font-medium text-ink-secondary"
      {...rest}
    >
      {children}
      {required && (
        <span aria-hidden="true" className="ml-0.5 text-danger">
          *
        </span>
      )}
    </label>
  );
};

export default Label;
