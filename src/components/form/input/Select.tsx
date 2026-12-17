import type { ComponentPropsWithRef } from "react";

export type SelectProps = Omit<
  ComponentPropsWithRef<"select">,
  "className" | "style" | "multiple" | "size" | "role"
>;

export default function Select(props: SelectProps) {
  return (
    <div className="relative min-w-0">
      <select {...props} className="form-select form-picker-control appearance-none" />
      <span className="form-picker-chevron" aria-hidden="true" />
    </div>
  );
}
