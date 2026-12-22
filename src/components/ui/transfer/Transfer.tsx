import React, { useMemo, useState } from "react";

export interface TransferProps<T> {
  availableItems: T[];
  selectedItems: T[];
  getKey: (item: T) => string;
  filterOption: (item: T, keyword: string) => boolean;
  onChange: (nextSelectedKeys: string[]) => void;
  renderItem: (item: T, side: "left" | "right") => React.ReactNode;
  renderRightExtra?: (item: T) => React.ReactNode;
  leftTitle: string;
  rightTitle: string;
  leftPlaceholder?: string;
  rightPlaceholder?: string;
  disabled?: boolean;
}

const MoveButton: React.FC<{
  onClick: () => void;
  disabled: boolean;
  highlight?: "primary" | "soft" | "none";
  title: string;
  iconPath: string;
}> = ({ onClick, disabled, highlight = "none", title, iconPath }) => {
  const activeStyle =
    !disabled && highlight === "primary"
      ? "border-brand bg-brand text-white font-semibold shadow-theme-xs hover:bg-brand-hover"
      : !disabled && highlight === "soft"
        ? "border-brand-border bg-brand-soft text-brand-ink hover:bg-brand-soft-hover"
        : "border-line-strong bg-surface text-ink-secondary hover:bg-surface-muted disabled:border-line";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25 disabled:cursor-not-allowed disabled:opacity-40 ${activeStyle}`}
    >
      <svg
        aria-hidden="true"
        className="h-4 w-4 rotate-90 sm:rotate-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d={iconPath}
        />
      </svg>
    </button>
  );
};

export function Transfer<T>({
  availableItems,
  selectedItems,
  getKey,
  filterOption,
  onChange,
  renderItem,
  renderRightExtra,
  leftTitle,
  rightTitle,
  leftPlaceholder = "搜索待选项...",
  rightPlaceholder = "搜索已选项...",
  disabled = false,
}: TransferProps<T>) {
  const [leftSearch, setLeftSearch] = useState("");
  const [rightSearch, setRightSearch] = useState("");
  const [leftChecked, setLeftChecked] = useState<string[]>([]);
  const [rightChecked, setRightChecked] = useState<string[]>([]);

  const availableSet = useMemo(
    () => new Set(availableItems.map(getKey)),
    [availableItems, getKey],
  );
  const selectedKeys = useMemo(
    () => selectedItems.map(getKey),
    [selectedItems, getKey],
  );
  const selectedSet = useMemo(() => new Set(selectedKeys), [selectedKeys]);

  const filteredAvailable = useMemo(
    () => availableItems.filter((item) => filterOption(item, leftSearch)),
    [availableItems, filterOption, leftSearch],
  );

  const filteredSelected = useMemo(
    () => selectedItems.filter((item) => filterOption(item, rightSearch)),
    [selectedItems, filterOption, rightSearch],
  );

  const activeLeftChecked = useMemo(
    () =>
      leftChecked.filter((k) => availableSet.has(k) && !selectedSet.has(k)),
    [leftChecked, availableSet, selectedSet],
  );
  const leftCheckedSet = useMemo(
    () => new Set(activeLeftChecked),
    [activeLeftChecked],
  );

  const activeRightChecked = useMemo(
    () => rightChecked.filter((k) => selectedSet.has(k)),
    [rightChecked, selectedSet],
  );
  const rightCheckedSet = useMemo(
    () => new Set(activeRightChecked),
    [activeRightChecked],
  );

  const visibleLeftCheckedCount = useMemo(
    () =>
      filteredAvailable.reduce(
        (acc, item) => (leftCheckedSet.has(getKey(item)) ? acc + 1 : acc),
        0,
      ),
    [filteredAvailable, leftCheckedSet, getKey],
  );

  const visibleRightCheckedCount = useMemo(
    () =>
      filteredSelected.reduce(
        (acc, item) => (rightCheckedSet.has(getKey(item)) ? acc + 1 : acc),
        0,
      ),
    [filteredSelected, rightCheckedSet, getKey],
  );

  const isAllLeftChecked =
    filteredAvailable.length > 0 &&
    visibleLeftCheckedCount === filteredAvailable.length;
  const isLeftIndeterminate =
    visibleLeftCheckedCount > 0 && !isAllLeftChecked;

  const isAllRightChecked =
    filteredSelected.length > 0 &&
    visibleRightCheckedCount === filteredSelected.length;
  const isRightIndeterminate =
    visibleRightCheckedCount > 0 && !isAllRightChecked;

  const handleMoveRight = () => {
    if (disabled || !activeLeftChecked.length) return;
    onChange(Array.from(new Set([...selectedKeys, ...activeLeftChecked])));
    setLeftChecked([]);
  };

  const handleMoveAllRight = () => {
    if (disabled || !filteredAvailable.length) return;
    const keys = filteredAvailable.map(getKey);
    onChange(Array.from(new Set([...selectedKeys, ...keys])));
    setLeftChecked([]);
  };

  const handleMoveLeft = () => {
    if (disabled || !activeRightChecked.length) return;
    onChange(selectedKeys.filter((k) => !rightCheckedSet.has(k)));
    setRightChecked([]);
  };

  const handleMoveAllLeft = () => {
    if (disabled || !filteredSelected.length) return;
    const removeSet = new Set(filteredSelected.map(getKey));
    onChange(selectedKeys.filter((k) => !removeSet.has(k)));
    setRightChecked([]);
  };

  const handleRemoveSingle = (key: string) => {
    if (disabled) return;
    onChange(selectedKeys.filter((k) => k !== key));
    setRightChecked((prev) => prev.filter((k) => k !== key));
  };

  const handleToggleAllLeft = () => {
    if (disabled) return;
    const visibleSet = new Set(filteredAvailable.map(getKey));
    if (isAllLeftChecked) {
      setLeftChecked((prev) => prev.filter((k) => !visibleSet.has(k)));
    } else {
      setLeftChecked((prev) => Array.from(new Set([...prev, ...visibleSet])));
    }
  };

  const handleToggleAllRight = () => {
    if (disabled) return;
    const visibleSet = new Set(filteredSelected.map(getKey));
    if (isAllRightChecked) {
      setRightChecked((prev) => prev.filter((k) => !visibleSet.has(k)));
    } else {
      setRightChecked((prev) => Array.from(new Set([...prev, ...visibleSet])));
    }
  };

  const toggleLeftItem = (key: string) => {
    if (disabled) return;
    setLeftChecked((prev) =>
      leftCheckedSet.has(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const toggleRightItem = (key: string) => {
    if (disabled) return;
    setRightChecked((prev) =>
      rightCheckedSet.has(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  return (
    <div
      className={`flex flex-col sm:flex-row items-stretch gap-3${disabled ? " opacity-60" : ""}`}
    >
      {/* 左栏：待选候选池（中性克制银灰视觉） */}
      <div className="flex-1 flex flex-col rounded-xl border border-line bg-surface overflow-hidden shadow-theme-xs">
        <div className="p-3 border-b border-line bg-surface-muted flex items-center justify-between gap-2">
          <label className="flex items-center gap-2 cursor-pointer text-body-sm font-semibold text-ink-secondary select-none">
            <input
              ref={(el) => {
                if (el) el.indeterminate = isLeftIndeterminate;
              }}
              type="checkbox"
              checked={isAllLeftChecked}
              onChange={handleToggleAllLeft}
              disabled={disabled || filteredAvailable.length === 0}
              className="form-choice-input size-4 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed"
            />
            <span>{leftTitle}</span>
            <span className="px-2 py-0.5 rounded-full text-caption font-medium tabular-nums bg-surface border border-line-strong text-ink-secondary">
              {availableItems.length}
            </span>
          </label>
          <span className="text-caption text-ink-muted tabular-nums">
            已勾选 {activeLeftChecked.length} 项
          </span>
        </div>

        <search className="p-2 border-b border-line-subtle bg-surface">
          <input
            type="search"
            aria-label={leftPlaceholder}
            placeholder={leftPlaceholder}
            value={leftSearch}
            disabled={disabled}
            onChange={(e) => setLeftSearch(e.target.value)}
            className="w-full px-2.5 py-1.5 text-body-sm rounded-lg border border-line-strong bg-surface text-ink placeholder:text-ink-placeholder focus:outline-none focus:border-brand-focus focus:ring-3 focus:ring-brand/15"
          />
        </search>

        <div className="flex-1 max-h-76 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {filteredAvailable.length === 0 ? (
            <div className="py-8 text-center text-body-sm text-ink-muted">
              {leftSearch ? "未找到匹配项" : "已全部移入右侧"}
            </div>
          ) : (
            filteredAvailable.map((item) => {
              const key = getKey(item);
              const isChecked = leftCheckedSet.has(key);
              return (
                <label
                  key={key}
                  className={`flex items-start gap-2.5 px-2.5 py-2 rounded-lg transition-colors select-none border ${disabled ? "cursor-not-allowed" : "cursor-pointer"} ${isChecked ? "bg-brand-soft border-brand-border" : "hover:bg-surface-muted border-transparent"}`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    disabled={disabled}
                    onChange={() => toggleLeftItem(key)}
                    className="form-choice-input mt-0.5 size-4 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed"
                  />
                  <div className="flex-1 min-w-0 text-left">
                    {renderItem(item, "left")}
                  </div>
                </label>
              );
            })
          )}
        </div>
      </div>

      {/* 中间穿梭控制栏（勾选后动态高亮方向按钮） */}
      <div className="flex sm:flex-col items-center justify-center gap-2 py-1 sm:py-0 shrink-0">
        <MoveButton
          onClick={handleMoveRight}
          disabled={disabled || activeLeftChecked.length === 0}
          highlight="primary"
          title="移入所选"
          iconPath="M9 5l7 7-7 7"
        />
        <MoveButton
          onClick={handleMoveLeft}
          disabled={disabled || activeRightChecked.length === 0}
          highlight="soft"
          title="移出所选"
          iconPath="M15 19l-7-7 7-7"
        />
        <MoveButton
          onClick={handleMoveAllRight}
          disabled={disabled || filteredAvailable.length === 0}
          title="全部移入"
          iconPath="M13 5l7 7-7 7M5 5l7 7-7 7"
        />
        <MoveButton
          onClick={handleMoveAllLeft}
          disabled={disabled || filteredSelected.length === 0}
          title="全部移出"
          iconPath="M11 19l-7-7 7-7M19 19l-7-7 7-7"
        />
      </div>

      {/* 右栏：已选生效区（柔蓝表头 + 银白托盘 + 独立白底条目卡） */}
      <div className="flex-1 flex flex-col rounded-xl border border-brand-border bg-canvas overflow-hidden shadow-theme-xs">
        <div className="p-3 border-b border-brand-border bg-brand-soft flex items-center justify-between gap-2">
          <label className="flex items-center gap-2 cursor-pointer text-body-sm font-semibold text-brand-ink select-none">
            <input
              ref={(el) => {
                if (el) el.indeterminate = isRightIndeterminate;
              }}
              type="checkbox"
              checked={isAllRightChecked}
              onChange={handleToggleAllRight}
              disabled={disabled || filteredSelected.length === 0}
              className="form-choice-input size-4 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed"
            />
            <span>{rightTitle}</span>
            <span className="px-2 py-0.5 rounded-full text-caption font-semibold tabular-nums bg-brand text-white">
              {selectedItems.length}
            </span>
          </label>
          <span className="text-caption font-medium text-brand-ink tabular-nums">
            已勾选 {activeRightChecked.length} 项
          </span>
        </div>

        <search className="p-2 border-b border-line bg-surface">
          <input
            type="search"
            aria-label={rightPlaceholder}
            placeholder={rightPlaceholder}
            value={rightSearch}
            disabled={disabled}
            onChange={(e) => setRightSearch(e.target.value)}
            className="w-full px-2.5 py-1.5 text-body-sm rounded-lg border border-line-strong bg-surface text-ink placeholder:text-ink-placeholder focus:outline-none focus:border-brand-focus focus:ring-3 focus:ring-brand/15"
          />
        </search>

        <div className="flex-1 max-h-76 overflow-y-auto p-2 space-y-1.5 custom-scrollbar">
          {filteredSelected.length === 0 ? (
            <div className="py-8 text-center text-body-sm text-ink-muted">
              {rightSearch ? "未找到匹配项" : "暂未选择，请从左侧勾选移入"}
            </div>
          ) : (
            filteredSelected.map((item) => {
              const key = getKey(item);
              const isChecked = rightCheckedSet.has(key);
              return (
                <div
                  key={key}
                  className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg transition-colors select-none border shadow-theme-xs ${isChecked ? "bg-brand-soft border-brand-focus" : "bg-surface border-line hover:border-brand-border"}`}
                >
                  <label
                    className={`flex items-start gap-2.5 flex-1 min-w-0 ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      disabled={disabled}
                      onChange={() => toggleRightItem(key)}
                      className="form-choice-input mt-0.5 size-4 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed"
                    />
                    <div className="flex-1 min-w-0 text-left">
                      {renderItem(item, "right")}
                    </div>
                  </label>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {renderRightExtra?.(item)}
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => handleRemoveSingle(key)}
                      aria-label="移除此项"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink-muted hover:text-danger-ink hover:bg-danger-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <svg
                        aria-hidden="true"
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default Transfer;
