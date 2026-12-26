import React, { useEffect, useRef, useState } from "react";

export interface PropRow {
  name: string;
  type: string;
  defaultValue?: string;
  required?: boolean;
  description: string;
}

export const DemoCard: React.FC<{
  title: string;
  description?: string;
  code: string;
  children: React.ReactNode;
}> = ({ title, description, code, children }) => {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  return (
    <section className="rounded-2xl border border-line bg-surface shadow-theme-xs overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-line-subtle flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-title-card font-semibold text-ink">{title}</h2>
          {description && (
            <p className="mt-0.5 text-body-sm text-ink-muted">
              {description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-line text-caption font-medium text-ink-secondary hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition"
          >
            {copied ? "已复制 ✓" : "复制代码"}
          </button>
          <button
            type="button"
            aria-expanded={showCode}
            onClick={() => setShowCode((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-caption font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition ${
              showCode
                ? "border-brand-border bg-brand-soft text-brand-ink"
                : "border-line text-ink-secondary hover:bg-canvas"
            }`}
          >
            <span>{showCode ? "收起源码" : "查看源码"}</span>
          </button>
        </div>
      </div>

      {/* Live Preview Canvas */}
      <div className="p-5 sm:p-6 bg-canvas/45">{children}</div>

      {/* Collapsible Code Block */}
      {showCode && (
        <div className="border-t border-line bg-surface-muted text-ink overflow-x-auto">
          <pre className="p-4 text-body-sm font-mono">
            <code>{code.trim()}</code>
          </pre>
        </div>
      )}
    </section>
  );
};

export const PropsTable: React.FC<{
  title?: string;
  rows: PropRow[];
}> = ({ title = "Props 参数说明", rows }) => {
  const handleToggle = (event: React.SyntheticEvent<HTMLDetailsElement>) => {
    const current = event.currentTarget;
    if (current.open && !("name" in HTMLDetailsElement.prototype)) {
      document
        .querySelectorAll<HTMLDetailsElement>(
          'details[data-props-accordion="true"]',
        )
        .forEach((el) => {
          if (el !== current) {
            el.open = false;
          }
        });
    }
  };

  return (
    <details
      {...({
        name: "showcase-page-props",
      } as React.DetailsHTMLAttributes<HTMLDetailsElement>)}
      data-props-accordion="true"
      onToggle={handleToggle}
      className="group rounded-2xl border border-line bg-surface shadow-theme-xs overflow-hidden"
    >
      <summary className="flex cursor-pointer list-none select-none items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/30 [&::-webkit-details-marker]:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand-ink ring-1 ring-inset ring-brand-border transition-colors group-hover:bg-brand-soft-hover"
          >
            <svg
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 motion-reduce:transition-none group-open:rotate-90"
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
          </span>
          <span className="truncate text-title-card font-semibold text-ink">
            {title}
          </span>
          <span className="shrink-0 rounded-full bg-surface-muted px-2 py-0.5 text-caption font-medium text-ink-muted tabular-nums">
            {rows.length} 项
          </span>
        </div>

        <span className="shrink-0 text-caption font-medium text-brand-ink group-open:hidden">
          查看参数
        </span>
        <span className="hidden shrink-0 text-caption font-medium text-brand-ink group-open:inline">
          收起参数
        </span>
      </summary>

      <div className="border-t border-line overflow-x-auto">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-surface-muted border-b border-line">
            <tr>
              <th scope="col" className="px-5 py-3 text-body-sm font-semibold text-ink-muted">
                属性名
              </th>
              <th scope="col" className="px-5 py-3 text-body-sm font-semibold text-ink-muted">
                类型
              </th>
              <th scope="col" className="px-5 py-3 text-body-sm font-semibold text-ink-muted">
                默认值
              </th>
              <th scope="col" className="px-5 py-3 text-body-sm font-semibold text-ink-muted">
                说明
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-subtle">
            {rows.map((row) => (
              <tr
                key={row.name}
                className="hover:bg-canvas transition-colors"
              >
                <td className="px-5 py-3 text-body-sm font-mono font-medium text-brand-ink whitespace-nowrap">
                  {row.name}
                  {row.required && (
                    <span className="ml-1 text-danger" title="必填">
                      *
                    </span>
                  )}
                </td>
                <td className="px-5 py-3 text-body-sm font-mono text-ink-secondary">
                  {row.type}
                </td>
                <td className="px-5 py-3 text-body-sm font-mono text-ink-muted whitespace-nowrap">
                  {row.defaultValue ?? "-"}
                </td>
                <td className="px-5 py-3 text-body-sm text-ink-secondary">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
};
