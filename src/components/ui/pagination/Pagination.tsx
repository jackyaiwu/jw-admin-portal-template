import type React from "react";

export interface PaginationProps {
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const PAGE_BTN_BASE =
  "inline-flex min-h-8 min-w-8 items-center justify-center rounded-lg px-2 text-body-sm tabular-nums ring-1 ring-inset transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/15";

const NAV_BTN_CLASS =
  "inline-flex min-h-8 items-center justify-center rounded-lg bg-surface px-2 py-1 text-ink-secondary ring-1 ring-inset ring-line-strong transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/15 disabled:cursor-not-allowed disabled:opacity-50";

const Pagination: React.FC<PaginationProps> = ({
  total,
  page,
  pageSize,
  onPageChange,
}) => {
  if (total <= 0) return null;

  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * safePageSize + 1;
  const end = Math.min(safePage * safePageSize, total);

  const renderPageNumbers = () => {
    const pages: React.ReactNode[] = [];
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= safePage - 1 && i <= safePage + 1)
      ) {
        const isCurrent = i === safePage;
        const stateClass = isCurrent
          ? "bg-brand-soft font-semibold text-brand-ink ring-brand-border hover:bg-brand-soft-hover"
          : "bg-surface font-medium text-ink-secondary ring-line-strong hover:bg-canvas";

        pages.push(
          <button
            key={i}
            type="button"
            aria-current={isCurrent ? "page" : undefined}
            aria-label={`第 ${i} 页`}
            onClick={() => {
              if (!isCurrent) onPageChange(i);
            }}
            className={`${PAGE_BTN_BASE} ${stateClass}`}
          >
            {i}
          </button>,
        );
      } else if (
        (i === safePage - 2 && i > 1) ||
        (i === safePage + 2 && i < totalPages)
      ) {
        pages.push(
          <span
            key={`ellipsis-${i}`}
            aria-hidden="true"
            className="px-1 text-ink-placeholder select-none"
          >
            …
          </span>,
        );
      }
    }
    return pages;
  };

  return (
    <nav
      aria-label="分页导航"
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-body-sm text-ink-muted"
    >
      <div className="tabular-nums">
        共 <span className="font-mono font-semibold text-ink">{total}</span> 条 · 第{" "}
        <span className="font-mono">{start}</span>-
        <span className="font-mono">{end}</span> 条
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="上一页"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className={NAV_BTN_CLASS}
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <div className="flex items-center gap-1">{renderPageNumbers()}</div>

        <button
          type="button"
          aria-label="下一页"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className={NAV_BTN_CLASS}
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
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
      </div>
    </nav>
  );
};

export default Pagination;
