import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useId,
  useState,
} from "react";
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

export interface TableExpansion<Key extends React.Key = React.Key> {
  /** 非受控模式下初始默认展开的行键（固定手风琴单开） */
  defaultExpandedKey?: Key | null;
  /** 受控模式下当前展开的行键（固定手风琴单开） */
  expandedKey?: Key | null;
  /** 展开行切换回调（展开新行返回新行键，收起当前行返回 null） */
  onChange?: (expandedKey: Key | null) => void;
}

export interface TableProps<Key extends React.Key = React.Key>
  extends Omit<
    React.TableHTMLAttributes<HTMLTableElement>,
    "className" | "style"
  > {
  selection?: TableSelection<Key>;
  expansion?: TableExpansion<Key>;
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
  /** 一级跨列内嵌子表内容（物理锁定深度为 1，子表内部不再嵌套展开） */
  expandedContent?: React.ReactNode;
  /** 展开按钮无障碍读屏名称主体（例如主行名称，默认回退至 rowKey） */
  expandLabel?: string;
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

const TableDepthContext = createContext<number>(0);

interface TableExpansionState {
  isHeader: boolean;
  expandedKey: React.Key | null;
  toggleRow: (key: React.Key) => void;
}

const TableExpansionContext = createContext<TableExpansionState | null>(null);

function ExpandCell({
  expansion,
  canExpand,
  isExpanded,
  label,
  panelId,
  onToggle,
}: {
  expansion: TableExpansionState;
  canExpand: boolean;
  isExpanded: boolean;
  label: string;
  panelId: string;
  onToggle: () => void;
}) {
  if (expansion.isHeader) {
    return (
      <th
        scope="col"
        className="w-px py-3.5 pl-4 pr-0 align-middle [&+th]:pl-2.5"
      >
        <span className="sr-only">展开明细</span>
      </th>
    );
  }

  return (
    <td
      className="w-px py-3.5 pl-4 pr-0 align-middle [&+td]:pl-2.5"
      onClick={canExpand ? (event) => event.stopPropagation() : undefined}
    >
      {canExpand ? (
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={isExpanded ? panelId : undefined}
          aria-label={`${isExpanded ? "收起" : "展开"} ${label}`}
          onClick={onToggle}
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-ink ring-1 ring-inset ring-brand-border transition-colors hover:bg-brand-soft-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
        >
          <svg
            aria-hidden="true"
            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 motion-reduce:transition-none ${
              isExpanded ? "rotate-90" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.2}
              d="M9 6l6 6-6 6"
            />
          </svg>
        </button>
      ) : (
        <span aria-hidden="true" className="inline-block h-6 w-6 shrink-0" />
      )}
    </td>
  );
}

export const TableContainer: React.FC<TableContainerProps> = ({
  children,
  ariaLabel,
  ariaLabelledBy,
  ref,
  ...rest
}) => {
  const depth = useContext(TableDepthContext);
  const isNested = depth >= 1;

  return (
    <div
      ref={ref}
      data-slot="table-container"
      className={`@container overflow-hidden border border-line bg-surface ${
        isNested ? "rounded-lg" : "rounded-xl shadow-theme-xs"
      }`}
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
  expansion,
  ref,
  ...rest
}: TableProps<Key>) {
  const depth = useContext(TableDepthContext);
  // 物理锁定展开深度上限为 1：内嵌子表不再启用展开上下文
  const allowExpansion = depth === 0 && Boolean(expansion);

  const [uncontrolledExpandedKey, setUncontrolledExpandedKey] =
    useState<React.Key | null>(() => expansion?.defaultExpandedKey ?? null);

  const activeExpandedKey =
    allowExpansion && expansion
      ? expansion.expandedKey !== undefined
        ? expansion.expandedKey
        : uncontrolledExpandedKey
      : null;

  const expansionState: TableExpansionState | null =
    allowExpansion && expansion
      ? {
          isHeader: false,
          expandedKey: activeExpandedKey,
          toggleRow(key) {
            const nextKey = (
              activeExpandedKey === key ? null : key
            ) as Key | null;
            if (expansion.expandedKey === undefined) {
              setUncontrolledExpandedKey(nextKey);
            }
            expansion.onChange?.(nextKey);
          },
        }
      : null;

  return (
    <TableSelectionContext.Provider
      value={selection ? createSelectionState(selection) : null}
    >
      <TableExpansionContext.Provider value={expansionState}>
        <table
          ref={ref}
          className="min-w-full border-separate border-spacing-0 text-left"
          {...rest}
        >
          {children}
        </table>
      </TableExpansionContext.Provider>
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
  const expansion = useContext(TableExpansionContext);

  return (
    <thead
      ref={ref}
      className={`bg-surface-muted [&_th]:border-b [&_th]:border-line${sticky ? " sticky top-0 z-10" : ""}`}
      {...rest}
    >
      <TableSelectionContext.Provider
        value={selection && { ...selection, isHeader: true }}
      >
        <TableExpansionContext.Provider
          value={expansion && { ...expansion, isHeader: true }}
        >
          {children}
        </TableExpansionContext.Provider>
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
      className="bg-surface [&>tr:not(:last-child)>td]:border-b [&>tr:not(:last-child)>th]:border-b [&>tr:not(:last-child)>td]:border-line-subtle [&>tr:not(:last-child)>th]:border-line-subtle [&>tr[data-expanded-parent='true']>td]:border-line [&>tr[data-expanded-panel='true']:not(:last-child)>td]:border-line"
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
  expandedContent,
  expandLabel,
  ref,
  ...rest
}) => {
  const selection = useContext(TableSelectionContext);
  const expansion = useContext(TableExpansionContext);
  const panelId = useId();

  const hasExpandedContent =
    expandedContent !== undefined &&
    expandedContent !== null &&
    expandedContent !== false;
  const canExpand =
    Boolean(expansion && !expansion.isHeader) &&
    rowKey !== undefined &&
    hasExpandedContent;
  const isExpanded = Boolean(
    canExpand && expansion && expansion.expandedKey === rowKey,
  );

  const handleRowClick = (event: React.MouseEvent<HTMLTableRowElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || !canExpand || rowKey === undefined) return;
    const target = event.target as Element | null;
    if (
      target?.closest(
        'button, a, input, select, textarea, label, summary, [role="button"]',
      )
    ) {
      return;
    }
    expansion?.toggleRow(rowKey);
  };

  const isRowClickable = Boolean(onClick || canExpand);

  const dataColSpan = isExpanded
    ? Children.toArray(children).reduce<number>((sum, child) => {
        if (
          isValidElement<{ colSpan?: number }>(child) &&
          typeof child.props.colSpan === "number"
        ) {
          return sum + child.props.colSpan;
        }
        return sum + 1;
      }, 0)
    : 1;
  const totalColSpan =
    Math.max(dataColSpan, 1) +
    (selection ? 1 : 0) +
    (expansion && !expansion.isHeader ? 1 : 0);

  return (
    <>
      <tr
        ref={ref}
        data-expanded-parent={isExpanded ? "true" : undefined}
        onClick={isRowClickable ? handleRowClick : undefined}
        className={`group transition-colors hover:bg-canvas${isRowClickable ? " cursor-pointer" : ""}`}
        {...rest}
      >
        {selection && <SelectionCell selection={selection} rowKey={rowKey} />}
        {expansion && (
          <ExpandCell
            expansion={expansion}
            canExpand={canExpand}
            isExpanded={isExpanded}
            label={expandLabel ?? (rowKey !== undefined ? `行 ${String(rowKey)}` : "当前行")}
            panelId={panelId}
            onToggle={() => {
              if (rowKey !== undefined) {
                expansion.toggleRow(rowKey);
              }
            }}
          />
        )}
        {children}
      </tr>
      {isExpanded && (
        <tr
          id={panelId}
          data-expanded-panel="true"
          className="bg-canvas"
        >
          <td
            colSpan={totalColSpan}
            className={`py-3 pr-4 ${
              selection ? "pl-4 sm:pl-20.5" : "pl-4 sm:pl-12.5"
            }`}
          >
            <TableDepthContext.Provider value={1}>
              {expandedContent}
            </TableDepthContext.Provider>
          </td>
        </tr>
      )}
    </>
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
  const depth = useContext(TableDepthContext);
  const CellTag = isHeader ? "th" : "td";
  const alignClass = ALIGN_CLASSES[align];
  const padClass = depth >= 1 ? "px-4 py-2.5" : "px-5 py-3.5";

  const baseClass = isHeader
    ? `${padClass} ${alignClass} text-body-sm font-semibold text-ink-muted whitespace-nowrap`
    : `${padClass} ${alignClass} text-body-sm font-normal align-middle ${tone === "muted" ? "text-ink-muted" : "text-ink"}${tabular ? " tabular-nums" : ""}`;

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
