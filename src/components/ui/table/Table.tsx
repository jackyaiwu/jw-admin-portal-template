import type React from "react";

export interface TableContainerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "className" | "style"> {
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ref?: React.Ref<HTMLDivElement>;
}

export interface TableProps
  extends Omit<
    React.TableHTMLAttributes<HTMLTableElement>,
    "className" | "style"
  > {
  ref?: React.Ref<HTMLTableElement>;
}

export interface TableHeaderProps
  extends Omit<
    React.HTMLAttributes<HTMLTableSectionElement>,
    "className" | "style"
  > {
  sticky?: boolean;
  ref?: React.Ref<HTMLTableSectionElement>;
}

export interface TableBodyProps
  extends Omit<
    React.HTMLAttributes<HTMLTableSectionElement>,
    "className" | "style"
  > {
  ref?: React.Ref<HTMLTableSectionElement>;
}

export interface TableRowProps
  extends Omit<
    React.HTMLAttributes<HTMLTableRowElement>,
    "className" | "style"
  > {
  ref?: React.Ref<HTMLTableRowElement>;
}

export type TableCellTone = "default" | "muted";
export type TableCellAlign = "left" | "center" | "right";
export type TableCellSubTextVariant = "info" | "warning" | "error";

export interface TableCellProps
  extends Omit<
    React.TdHTMLAttributes<HTMLTableCellElement> &
      React.ThHTMLAttributes<HTMLTableCellElement>,
    "className" | "style" | "align"
  > {
  isHeader?: boolean;
  stickyStart?: boolean;
  tone?: TableCellTone;
  tabular?: boolean;
  align?: TableCellAlign;
  subText?: React.ReactNode;
  subTextVariant?: TableCellSubTextVariant;
  ref?: React.Ref<HTMLTableCellElement>;
}

const ALIGN_CLASSES: Record<TableCellAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const SUBTEXT_COLOR_CLASSES: Record<TableCellSubTextVariant, string> = {
  info: "text-ink-muted",
  warning: "text-warning-ink",
  error: "text-danger-ink",
};

export const TableContainer: React.FC<TableContainerProps> = ({
  children,
  ariaLabel,
  ariaLabelledBy,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className="@container overflow-hidden rounded-xl border border-line bg-surface shadow-theme-xs"
      {...rest}
    >
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={ariaLabelledBy}
        aria-label={
          !ariaLabelledBy ? (ariaLabel ?? "数据表格滚动区域") : undefined
        }
        className="max-w-full overflow-x-auto custom-scrollbar focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/30"
      >
        {children}
      </div>
    </div>
  );
};

export const Table: React.FC<TableProps> = ({ children, ref, ...rest }) => {
  return (
    <table
      ref={ref}
      className="min-w-full border-separate border-spacing-0 text-left"
      {...rest}
    >
      {children}
    </table>
  );
};

export const TableHeader: React.FC<TableHeaderProps> = ({
  children,
  sticky = false,
  ref,
  ...rest
}) => {
  return (
    <thead
      ref={ref}
      className={`bg-surface-muted [&_th]:border-b [&_th]:border-line${sticky ? " sticky top-0 z-10" : ""}`}
      {...rest}
    >
      {children}
    </thead>
  );
};

export const TableBody: React.FC<TableBodyProps> = ({
  children,
  ref,
  ...rest
}) => {
  return (
    <tbody
      ref={ref}
      className="bg-surface [&>tr:not(:last-child)>td]:border-b [&>tr:not(:last-child)>th]:border-b [&>tr:not(:last-child)>td]:border-line-subtle [&>tr:not(:last-child)>th]:border-line-subtle"
      {...rest}
    >
      {children}
    </tbody>
  );
};

export const TableRow: React.FC<TableRowProps> = ({
  children,
  onClick,
  ref,
  ...rest
}) => {
  return (
    <tr
      ref={ref}
      onClick={onClick}
      className={`group transition-colors hover:bg-canvas${onClick ? " cursor-pointer" : ""}`}
      {...rest}
    >
      {children}
    </tr>
  );
};

export const TableCell: React.FC<TableCellProps> = ({
  children,
  isHeader = false,
  stickyStart = false,
  tone = "default",
  tabular = false,
  align = "left",
  subText,
  subTextVariant = "info",
  scope,
  ref,
  ...rest
}) => {
  const CellTag = isHeader ? "th" : "td";
  const alignClass = ALIGN_CLASSES[align];

  const baseClass = isHeader
    ? `px-5 py-3.5 ${alignClass} text-body-sm font-semibold text-ink-muted whitespace-nowrap`
    : `px-5 py-3.5 ${alignClass} text-body-sm font-normal align-middle ${tone === "muted" ? "text-ink-muted" : "text-ink"}${tabular ? " tabular-nums" : ""}`;

  const stickyClass = stickyStart
    ? isHeader
      ? " sticky start-0 z-20 bg-surface-muted"
      : " sticky start-0 z-1 bg-surface group-hover:bg-canvas"
    : "";

  return (
    <CellTag
      ref={ref}
      scope={isHeader ? (scope ?? "col") : scope}
      className={`${baseClass}${stickyClass}`}
      {...rest}
    >
      {!isHeader && subText !== undefined && subText !== null ? (
        <>
          <div className="font-medium text-ink">{children}</div>
          <div
            className={`mt-0.5 text-caption font-normal ${SUBTEXT_COLOR_CLASSES[subTextVariant]}`}
          >
            {subText}
          </div>
        </>
      ) : (
        children
      )}
    </CellTag>
  );
};
