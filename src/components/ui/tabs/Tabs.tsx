import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export interface TabItem {
  /** 唯一面板标识值，与 <TabPanel value="..."> 一一对应 */
  value: string;
  /** 标签显示名称（纯文本单一标准，不含数字徽标或图标） */
  label: string;
}

export interface TabsProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "className" | "style" | "defaultValue"
  > {
  /** 顶部标签列表配置 */
  items: readonly TabItem[];
  /** 受控模式当前激活标签值 */
  value?: string;
  /** 非受控模式初始激活标签值（默认取第一项） */
  defaultValue?: string;
  /** 标签切换回调 */
  onValueChange?: (value: string) => void;
  /** 顶栏右侧自由操作区插槽（如放置搜索框 + 页面主操作按钮） */
  actions?: React.ReactNode;
  /** 无障碍标签栏名称（默认“内容视图切换”） */
  ariaLabel?: string;
  ref?: React.Ref<HTMLDivElement>;
}

export interface TabPanelProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "className" | "style"> {
  /** 对应 TabItem 的 value；仅在匹配当前激活值时挂载渲染 */
  value: string;
  ref?: React.Ref<HTMLDivElement>;
}

interface TabsContextValue {
  activeValue: string;
  baseId: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function makeDomSafeSegment(value: string): string {
  return encodeURIComponent(value).replace(/%/g, "_");
}

function mergeRefs<T>(
  ...refs: Array<React.Ref<T> | undefined>
): React.RefCallback<T> {
  return (node) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") {
        ref(node);
      } else {
        (ref as React.MutableRefObject<T | null>).current = node;
      }
    }
  };
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  value,
  defaultValue,
  onValueChange,
  actions,
  ariaLabel = "内容视图切换",
  children,
  ref,
  ...rest
}) => {
  const rawId = useId();
  const baseId = `tabs-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const fallbackFirstValue = items[0]?.value ?? "";
  const [uncontrolledValue, setUncontrolledValue] = useState<string>(
    () => defaultValue ?? fallbackFirstValue,
  );

  const isControlled = value !== undefined;
  const rawActive = isControlled ? value : uncontrolledValue;
  const activeValue = useMemo(() => {
    if (items.some((item) => item.value === rawActive)) {
      return rawActive;
    }
    return fallbackFirstValue;
  }, [items, rawActive, fallbackFirstValue]);

  // Scroll edge-fade fallback for browsers without CSS scroll-driven animations
  useEffect(() => {
    if (
      typeof CSS === "undefined" ||
      CSS.supports("animation-timeline", "scroll(self inline)")
    ) {
      return;
    }

    const scroller = scrollerRef.current;
    if (!scroller) return;

    const updateEdgeHints = () => {
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      scroller.dataset.moreStart = String(scroller.scrollLeft > 2);
      scroller.dataset.moreEnd = String(maxScroll - scroller.scrollLeft > 2);
    };

    updateEdgeHints();
    scroller.addEventListener("scroll", updateEdgeHints, { passive: true });
    window.addEventListener("resize", updateEdgeHints);
    return () => {
      scroller.removeEventListener("scroll", updateEdgeHints);
      window.removeEventListener("resize", updateEdgeHints);
    };
  }, [items]);

  const selectTab = useCallback(
    (nextValue: string, shouldFocus: boolean) => {
      if (!isControlled) {
        setUncontrolledValue(nextValue);
      }
      if (nextValue !== activeValue) {
        onValueChange?.(nextValue);
      }

      const btn = tabRefs.current.get(nextValue);
      if (btn) {
        if (shouldFocus) {
          btn.focus({ preventScroll: true });
        }
        const prefersReduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        btn.scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: prefersReduced ? "instant" : "smooth",
        });
      }
    },
    [activeValue, isControlled, onValueChange],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (items.length === 0) return;

    const currentIndex = items.findIndex((item) => item.value === activeValue);
    const safeIndex = currentIndex >= 0 ? currentIndex : 0;

    let nextIndex = -1;
    if (event.key === "ArrowRight") {
      nextIndex = (safeIndex + 1) % items.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (safeIndex - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      const targetItem = items[nextIndex];
      if (targetItem) {
        selectTab(targetItem.value, true);
      }
    }
  };

  const contextValue = useMemo<TabsContextValue>(
    () => ({ activeValue, baseId }),
    [activeValue, baseId],
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div
        ref={ref}
        className="overflow-hidden rounded-2xl border border-line bg-surface shadow-theme-xs"
        {...rest}
      >
        <div className="relative bg-surface px-4 pt-2.5 sm:px-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 border-b-2 border-brand"
          />
          <div className="flex min-w-0 flex-col-reverse gap-2.5 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
            <div
              ref={scrollerRef}
              role="tablist"
              aria-label={ariaLabel}
              onKeyDown={handleKeyDown}
              className="tabs-scroller"
            >
              {items.map((item) => {
                const isSelected = item.value === activeValue;
                const tabId = `${baseId}-tab-${makeDomSafeSegment(item.value)}`;

                return (
                  <button
                    key={item.value}
                    ref={(el) => {
                      if (el) {
                        tabRefs.current.set(item.value, el);
                      } else {
                        tabRefs.current.delete(item.value);
                      }
                    }}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectTab(item.value, false)}
                    className={`group relative inline-flex flex-none snap-start items-center justify-center rounded-t-xl border-x-2 border-t-2 border-b-0 px-4 text-body whitespace-nowrap transition-colors focus-visible:outline-none ${
                      isSelected
                        ? "mb-0 border-brand bg-surface pt-2 pb-2.5 font-semibold text-brand-ink"
                        : "mb-[2px] border-transparent py-1.5 font-medium text-ink-muted hover:bg-surface-muted hover:text-ink"
                    }`}
                  >
                    <span className="inline-flex items-center rounded-md px-1 -mx-1 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-brand">
                      <span
                        className="tabs-label-reserve"
                        data-text={item.label}
                      >
                        <span>{item.label}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {actions !== undefined && actions !== null && (
              <div className="relative z-10 flex w-full shrink-0 items-center justify-end gap-2.5 pt-0.5 sm:w-auto sm:pt-0 sm:pb-2.5">
                {actions}
              </div>
            )}
          </div>
        </div>

        {children}
      </div>
    </TabsContext.Provider>
  );
};

const FOCUSABLE_DESCENDANT_SELECTOR =
  'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

export const TabPanel: React.FC<TabPanelProps> = ({
  value,
  children,
  ref,
  ...rest
}) => {
  const context = useContext(TabsContext);
  const localRef = useRef<HTMLDivElement | null>(null);
  const [needsTabStop, setNeedsTabStop] = useState(false);

  const isActive = context !== null && context.activeValue === value;

  useLayoutEffect(() => {
    if (!isActive || !localRef.current) return;
    const hasFocusable = Boolean(
      localRef.current.querySelector(FOCUSABLE_DESCENDANT_SELECTOR),
    );
    setNeedsTabStop(!hasFocusable);
  }, [isActive, children]);

  if (!context || !isActive) {
    return null;
  }

  const safeValue = makeDomSafeSegment(value);
  const tabId = `${context.baseId}-tab-${safeValue}`;
  const panelId = `${context.baseId}-panel-${safeValue}`;

  return (
    <div
      ref={mergeRefs(localRef, ref)}
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={needsTabStop ? 0 : undefined}
      className="tabs-panel focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
      {...rest}
    >
      {children}
    </div>
  );
};

export default Tabs;
