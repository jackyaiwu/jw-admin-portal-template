import { createContext, useContext } from "react";
import type React from "react";
import { ChoiceInput } from "../../form/choice/ChoiceInput";

export interface TableContainerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "className" | "style"> {
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ref?: React.Ref<HTMLDivElement>;
}

export interface TableSelection<Key extends React.Key = React.Key> {
  rowKeys: readonly Key[];
  value: readonly Key[];
  onChange: (value: Key[]) => void;
}

export interface TableProps<Key extends React.Key = React.Key>
  extends Omit<
    React.TableHTMLAttributes<HTMLTableElement>,
    "className" | "style"
  > {
  selection?: TableSelection<Key>;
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
  rowKey?: React.Key;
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

interface SelectionCheckbox {
  checked: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  toggle: (checked: boolean) => void;
}

interface TableSelectionState {
  isHeader: boolean;
  selectAll: SelectionCheckbox;
  getRow: (key: React.Key) => SelectionCheckbox | undefined;
}

const TableSelectionContext = createContext<TableSelectionState | null>(null);

function createSelectionState<Key extends React.Key>(selection: TableSelection<Key>): TableSelectionState {
  const rowKeys = new Map<React.Key, Key>(selection.rowKeys.map((key) => [key, key]));
  const selected = new Set(selection.value);
  const selectedCount = Array.from(rowKeys.values()).filter((key) => selected.has(key)).length;
  const allSelected = rowKeys.size > 0 && selectedCount === rowKeys.size;

  function toggleKeys(keys: Iterable<Key>, checked: boolean) {
    const next = new Set(selected);
    for (const key of keys) {
      if (checked) next.add(key);
      else next.delete(key);
    }
    selection.onChange(Array.from(next));
  }

  return {
    isHeader: false,
    selectAll: {
      checked: allSelected,
      indeterminate: selectedCount > 0 && !allSelected,
      disabled: rowKeys.size === 0,
      toggle: (checked) => toggleKeys(rowKeys.values(), checked),
    },
    getRow(key) {
      const rowKey = rowKeys.get(key);
      if (rowKey === undefined) return undefined;
      return {
        checked: selected.has(rowKey),
        toggle: (checked) => toggleKeys([rowKey], checked),
      };
    },
  };
}

function SelectionCell({ selection, rowKey }: { selection: TableSelectionState; rowKey?: React.Key }) {
  const { isHeader } = selection;
  const Cell = isHeader ? "th" : "td";
  const checkbox = isHeader ? selection.selectAll : rowKey === undefined ? undefined : selection.getRow(rowKey);

  return (
    <Cell
      scope={isHeader ? "col" : undefined}
      className="w-px px-2 text-center align-middle [&_label]:justify-center [&_label]:gap-0"
      onClick={checkbox ? (event) => event.stopPropagation() : undefined}
    >
      {checkbox && (
        <span className={isHeader ? "hidden group-first:inline-block" : "contents"}>
          <ChoiceInput
            type="checkbox"
            label=""
            aria-label={isHeader ? "全选本页" : `选择行 ${rowKey}`}
            checked={checkbox.checked}
            disabled={checkbox.disabled}
            ref={(input) => {
              if (input) input.indeterminate = Boolean(checkbox.indeterminate);
            }}
            onChange={(event) => checkbox.toggle(event.currentTarget.checked)}
          />
        </span>
      )}
    </Cell>
  );
}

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
      data-slot="table-container"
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

export function Table<Key extends React.Key = React.Key>({
  children,
  selection,
  ref,
  ...rest
}: TableProps<Key>) {
  return (
    <TableSelectionContext.Provider value={selection ? createSelectionState(selection) : null}>
      <table
        ref={ref}
        className="min-w-full border-separate border-spacing-0 text-left"
        {...rest}
      >
        {children}
      </table>
    </TableSelectionContext.Provider>
  );
}

export const TableHeader: React.FC<TableHeaderProps> = ({
  children,
  sticky = false,
  ref,
  ...rest
}) => {
  const selection = useContext(TableSelectionContext);

  return (
    <thead
      ref={ref}
      className={`bg-surface-muted [&_th]:border-b [&_th]:border-line${sticky ? " sticky top-0 z-10" : ""}`}
      {...rest}
    >
      <TableSelectionContext.Provider value={selection && { ...selection, isHeader: true }}>
        {children}
      </TableSelectionContext.Provider>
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
  rowKey,
  ref,
  ...rest
}) => {
  const selection = useContext(TableSelectionContext);

  return (
    <tr
      ref={ref}
      onClick={onClick}
      className={`group transition-colors hover:bg-canvas${onClick ? " cursor-pointer" : ""}`}
      {...rest}
    >
      {selection && <SelectionCell selection={selection} rowKey={rowKey} />}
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
