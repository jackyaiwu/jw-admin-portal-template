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
import { createPortal } from "react-dom";
import Button from "../components/ui/button/Button";

export type ToastVariant = "info" | "success" | "warning" | "error";
export type ConfirmToastVariant = "primary" | "danger";

export interface ToastInput {
  variant: ToastVariant;
  title: string;
  message?: string;
  durationMs?: number;
}

export interface ConfirmToastInput {
  variant?: ConfirmToastVariant;
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  /** 倒计时秒数（如 5）；倒计时未结束前确认按钮不可点击 */
  countdownSeconds?: number;
  onConfirm: () => void | Promise<void>;
}

interface ToastItem extends ToastInput {
  id: string;
  durationMs: number;
}

interface ConfirmToastItem {
  id: string;
  variant: ConfirmToastVariant;
  title: string;
  message?: string;
  confirmText: string;
  cancelText: string;
  countdownSeconds: number;
  onConfirm: () => void | Promise<void>;
}

export interface ToastContextValue {
  showToast: (toast: ToastInput) => string;
  confirmToast: (options: ConfirmToastInput) => void;
  dismissToast: (id: string) => void;
  clearToasts: () => void;
}

const DEFAULT_DURATION_MS: Record<ToastVariant, number> = {
  success: 2200,
  info: 2200,
  warning: 3500,
  error: 4000,
};

const MAX_VISIBLE_TOASTS = 3;

const ToastContext = createContext<ToastContextValue | null>(null);

const VARIANT_STYLES: Record<
  ToastVariant,
  {
    border: string;
    iconWrap: string;
    icon: React.ReactNode;
  }
> = {
  success: {
    border: "border-success-border",
    iconWrap: "bg-success-soft text-success-ink",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
  },
  error: {
    border: "border-danger-border",
    iconWrap: "bg-danger-soft text-danger-ink",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <line x1="12" y1="8" x2="12" y2="12.5" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
  warning: {
    border: "border-warning-border",
    iconWrap: "bg-warning-soft text-warning-ink",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  info: {
    border: "border-brand-border",
    iconWrap: "bg-brand-soft text-brand-ink",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  },
};

const CloseIcon = (
  <svg
    aria-hidden="true"
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ToastCard: React.FC<{
  item: ToastItem;
  titleId?: string;
  messageId?: string;
  onDismiss: (id: string) => void;
}> = ({ item, titleId, messageId, onDismiss }) => {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onDismiss(item.id);
    }, item.durationMs);
    return () => window.clearTimeout(timer);
  }, [item.id, item.durationMs, onDismiss]);

  const style = VARIANT_STYLES[item.variant];
  const TitleTag = titleId ? "h1" : "div";

  return (
    <div
      className={`toast-card-enter w-full max-w-md rounded-2xl border ${style.border} bg-surface/95 px-4 py-3.5 shadow-theme-xl backdrop-blur-md`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${style.iconWrap}`}
        >
          {style.icon}
        </div>
        <div className="min-w-0 flex-1 pt-0.5">
          <TitleTag
            id={titleId}
            className="text-title-card font-semibold text-ink break-words"
          >
            {item.title}
          </TitleTag>
          {item.message && (
            <p
              id={messageId}
              className="mt-1 text-body-sm text-ink-secondary break-words"
            >
              {item.message}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => onDismiss(item.id)}
          aria-label="关闭提示"
          className="ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
        >
          {CloseIcon}
        </button>
      </div>
    </div>
  );
};

const ConfirmToastCard: React.FC<{
  item: ConfirmToastItem;
  titleId: string;
  messageId: string;
  submitting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}> = ({ item, titleId, messageId, submitting, onCancel, onConfirm }) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(item.countdownSeconds);

  useEffect(() => {
    setSecondsLeft(item.countdownSeconds);
  }, [item.id, item.countdownSeconds]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const visualStyle =
    item.variant === "danger" ? VARIANT_STYLES.error : VARIANT_STYLES.info;
  const isCountingDown = secondsLeft > 0;
  const focusCancelByDefault =
    item.variant === "danger" || item.countdownSeconds > 0;

  return (
    <div
      className={`toast-card-enter w-full max-w-md rounded-2xl border ${visualStyle.border} bg-surface px-5 py-4 shadow-theme-xl`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${visualStyle.iconWrap}`}
        >
          {visualStyle.icon}
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <h1
            id={titleId}
            className="text-title-card font-semibold text-ink break-words"
          >
            {item.title}
          </h1>
          {item.message && (
            <p
              id={messageId}
              className="mt-1 text-body-sm text-ink-secondary break-words"
            >
              {item.message}
            </p>
          )}
        </div>

        <button
          type="button"
          disabled={submitting}
          onClick={onCancel}
          aria-label="取消并关闭"
          className="ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {CloseIcon}
        </button>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2.5">
        <Button
          variant="outline"
          autoFocus={focusCancelByDefault}
          disabled={submitting}
          onClick={onCancel}
        >
          {item.cancelText}
        </Button>
        <Button
          variant={item.variant === "danger" ? "danger" : "primary"}
          autoFocus={!focusCancelByDefault}
          disabled={isCountingDown || submitting}
          onClick={onConfirm}
        >
          <span className="tabular-nums">
            {submitting
              ? "处理中..."
              : isCountingDown
                ? `${item.confirmText} (${secondsLeft}s)`
                : item.confirmText}
          </span>
        </Button>
      </div>
    </div>
  );
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [confirmItem, setConfirmItem] = useState<ConfirmToastItem | null>(null);
  const [confirmSubmitting, setConfirmSubmitting] = useState(false);

  const dialogTitleId = useId();
  const dialogMessageId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isProgrammaticReopenRef = useRef(false);
  const submittingRef = useRef(false);
  submittingRef.current = confirmSubmitting;

  const hasActiveOverlay = confirmItem !== null || toasts.length > 0;
  const hasActiveRef = useRef(hasActiveOverlay);
  hasActiveRef.current = hasActiveOverlay;

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const clearToasts = useCallback(() => {
    if (submittingRef.current) return;
    setToasts([]);
    setConfirmItem(null);
  }, []);

  const showToast = useCallback((input: ToastInput) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const durationMs =
      input.durationMs ?? DEFAULT_DURATION_MS[input.variant] ?? 2200;

    setToasts((prev) => {
      const next = [...prev, { ...input, id, durationMs }];
      return next.length > MAX_VISIBLE_TOASTS
        ? next.slice(next.length - MAX_VISIBLE_TOASTS)
        : next;
    });

    return id;
  }, []);

  const confirmToast = useCallback((options: ConfirmToastInput) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const safeCountdown = Math.max(
      0,
      Math.ceil(options.countdownSeconds ?? 0),
    );
    setToasts([]);
    setConfirmSubmitting(false);
    setConfirmItem({
      id,
      variant: options.variant ?? "danger",
      title: options.title,
      message: options.message,
      confirmText: options.confirmText ?? "确认",
      cancelText: options.cancelText ?? "取消",
      countdownSeconds: safeCountdown,
      onConfirm: options.onConfirm,
    });
  }, []);

  const handleCancelConfirm = useCallback(() => {
    if (submittingRef.current) return;
    setConfirmItem(null);
  }, []);

  const handleExecuteConfirm = useCallback(async () => {
    if (!confirmItem || submittingRef.current) return;
    const current = confirmItem;
    try {
      const result = current.onConfirm();
      if (result && typeof (result as Promise<void>).then === "function") {
        setConfirmSubmitting(true);
        await result;
      }
      setConfirmItem((prev) => (prev?.id === current.id ? null : prev));
    } finally {
      setConfirmSubmitting(false);
    }
  }, [confirmItem]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (hasActiveOverlay) {
      if (!dialog.open) {
        dialog.showModal();
      } else {
        const openDialogs = document.querySelectorAll("dialog[open]");
        if (
          openDialogs.length > 1 &&
          openDialogs[openDialogs.length - 1] !== dialog
        ) {
          isProgrammaticReopenRef.current = true;
          dialog.close();
          dialog.showModal();
        }
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [hasActiveOverlay, toasts, confirmItem]);

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  const contextValue = useMemo(
    () => ({ showToast, confirmToast, dismissToast, clearToasts }),
    [showToast, confirmToast, dismissToast, clearToasts],
  );

  const latestToast = toasts[toasts.length - 1];
  const activeHasMessage = confirmItem
    ? Boolean(confirmItem.message)
    : Boolean(latestToast?.message);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}

      {typeof document !== "undefined"
        ? createPortal(
            <dialog
              ref={dialogRef}
              {...({
                closedby: confirmSubmitting ? "none" : "closerequest",
              } as Record<string, string>)}
              aria-labelledby={hasActiveOverlay ? dialogTitleId : undefined}
              aria-describedby={
                hasActiveOverlay && activeHasMessage
                  ? dialogMessageId
                  : undefined
              }
              aria-label={!hasActiveOverlay ? "全局提示与操作确认" : undefined}
              onCancel={(event) => {
                if (submittingRef.current) {
                  event.preventDefault();
                }
              }}
              onClose={() => {
                if (dialogRef.current) {
                  dialogRef.current.returnValue = "";
                }
                if (isProgrammaticReopenRef.current) {
                  isProgrammaticReopenRef.current = false;
                  return;
                }
                if (hasActiveRef.current && !submittingRef.current) {
                  setConfirmItem(null);
                  setToasts([]);
                }
              }}
              className="m-0 h-dvh w-dvw max-h-none max-w-none border-0 bg-transparent p-0 text-ink focus:outline-none backdrop:bg-overlay backdrop:backdrop-blur-xs"
            >
              {hasActiveOverlay ? (
                <div className="flex min-h-full w-full flex-col items-center justify-center gap-3 p-4">
                  {confirmItem ? (
                    <ConfirmToastCard
                      key={confirmItem.id}
                      item={confirmItem}
                      titleId={dialogTitleId}
                      messageId={dialogMessageId}
                      submitting={confirmSubmitting}
                      onCancel={handleCancelConfirm}
                      onConfirm={handleExecuteConfirm}
                    />
                  ) : (
                    toasts.map((item, index) => {
                      const isLatest = index === toasts.length - 1;
                      return (
                        <ToastCard
                          key={item.id}
                          item={item}
                          titleId={isLatest ? dialogTitleId : undefined}
                          messageId={
                            isLatest && item.message
                              ? dialogMessageId
                              : undefined
                          }
                          onDismiss={dismissToast}
                        />
                      );
                    })
                  )}
                </div>
              ) : null}
            </dialog>,
            document.body,
          )
        : null}
    </ToastContext.Provider>
  );
};

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
