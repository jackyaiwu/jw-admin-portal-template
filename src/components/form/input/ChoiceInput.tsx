import { useId, type ComponentPropsWithRef } from "react";

type ChoiceInputProps = Omit<
  ComponentPropsWithRef<"input">,
  "className" | "style" | "children" | "type" | "size" | "role"
> & {
  label: string;
};

export type CheckboxProps = ChoiceInputProps;
export type RadioProps = ChoiceInputProps & { name: string };
export type SwitchProps = ChoiceInputProps;

const switchAttribute = { switch: "" } as const;
const supportsNativeSwitch =
  typeof HTMLInputElement !== "undefined" &&
  "switch" in HTMLInputElement.prototype;

function ChoiceInput({
  kind,
  label,
  id,
  ...props
}: ChoiceInputProps & { kind: "checkbox" | "radio" | "switch" }) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const isSwitch = kind === "switch";

  return (
    <label
      htmlFor={inputId}
      className="inline-flex min-h-11 min-w-11 max-w-full cursor-pointer items-center gap-2 py-1.5 text-body-sm font-medium text-ink-secondary has-disabled:cursor-not-allowed has-disabled:text-ink-muted"
    >
      <input
        {...props}
        {...(isSwitch ? switchAttribute : {})}
        id={inputId}
        type={kind === "radio" ? "radio" : "checkbox"}
        role={isSwitch && !supportsNativeSwitch ? "switch" : undefined}
        className={`${isSwitch ? "form-switch" : "form-choice-input size-4"} shrink-0 cursor-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60`}
      />
      <span className="min-w-0 wrap-break-word">{label}</span>
    </label>
  );
}

export function Checkbox(props: CheckboxProps) {
  return <ChoiceInput {...props} kind="checkbox" />;
}

export function Radio(props: RadioProps) {
  return <ChoiceInput {...props} kind="radio" />;
}

export function Switch(props: SwitchProps) {
  return <ChoiceInput {...props} kind="switch" />;
}
