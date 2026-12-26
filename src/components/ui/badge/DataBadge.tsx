import type React from "react";

export interface DataBadgeProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "disabled" | "className" | "style" | "type"
  > {
  ref?: React.Ref<HTMLButtonElement>;
}

const DataBadge: React.FC<DataBadgeProps> = ({
  children,
  ref,
  ...rest
}) => {
  return (
    <button
      ref={ref}
      type="button"
      aria-haspopup="dialog"
      className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-0.5 text-caption font-medium tabular-nums text-brand-ink ring-1 ring-inset ring-brand-border whitespace-nowrap transition-colors hover:bg-brand-soft-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
      {...rest}
    >
      <span>{children}</span>
      <svg
        aria-hidden="true"
        className="h-3 w-3 shrink-0 opacity-75"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </button>
  );
};

export default DataBadge;
