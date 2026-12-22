import type React from "react";
import { useEffect, useId, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Button from "../button/Button";

export type ModalWidth = "auto" | "md" | "lg" | "xl";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  title: string;
  children: React.ReactNode;
  width?: ModalWidth;
  submitText?: string;
  cancelText?: string;
  submitting?: boolean;
}

const MODAL_WIDTH_CLASSES: Record<ModalWidth, string> = {
  auto: "w-fit min-w-[min(32rem,calc(100%-2rem))] max-w-[min(72rem,calc(100%-2rem))]",
  md: "w-[calc(100%-2rem)] max-w-lg",
  lg: "w-[calc(100%-2rem)] max-w-3xl",
  xl: "w-[calc(100%-2rem)] max-w-5xl",
};

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  children,
  width = "auto",
  submitText = "保存",
  cancelText = "取消",
  submitting = false,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formBodyRef = useRef<HTMLDivElement>(null);
  const isOpenRef = useRef(isOpen);
  const submittingRef = useRef(submitting);
  const titleId = useId();

  isOpenRef.current = isOpen;
  submittingRef.current = submitting;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        if (!dialog.querySelector("[autofocus]")) {
          const firstField = formBodyRef.current?.querySelector<HTMLElement>(
            'input:not([type="hidden"]):not(:disabled), textarea:not(:disabled), select:not(:disabled)',
          );
          firstField?.focus({ preventScroll: true });
        }
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  if (typeof document === "undefined") return null;

  const handleSafeClose = () => {
    if (!submitting) {
      onClose();
    }
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!submitting) {
      onSubmit(event);
    }
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      data-modal-width={width}
      {...({
        closedby: submitting ? "none" : "closerequest",
      } as Record<string, string>)}
      aria-labelledby={titleId}
      onCancel={(event) => {
        if (submittingRef.current) {
          event.preventDefault();
        }
      }}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = "";
        }
        if (isOpenRef.current) {
          onClose();
        }
      }}
      className={`relative m-auto max-h-[calc(100dvh-2rem)] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-ink shadow-theme-xl focus:outline-none backdrop:bg-overlay backdrop:backdrop-blur-xs ${MODAL_WIDTH_CLASSES[width]}`}
    >
      {isOpen ? (
        <div className="flex max-h-[calc(100dvh-2rem)] min-w-0 flex-col">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line-subtle px-6 py-4">
            <h1 id={titleId} className="text-title-section font-semibold text-ink">
              {title}
            </h1>
            <button
              type="button"
              onClick={handleSafeClose}
              disabled={submitting}
              aria-label="关闭弹窗"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-40"
            >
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
            </button>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="flex min-h-0 min-w-0 flex-1 flex-col"
          >
            <div
              ref={formBodyRef}
              className="custom-scrollbar min-h-0 min-w-0 flex-1 space-y-4 overflow-auto px-6 py-5"
            >
              {children}
            </div>

            <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-line-subtle px-6 py-4">
              <Button
                variant="outline"
                onClick={handleSafeClose}
                disabled={submitting}
              >
                {cancelText}
              </Button>
              <Button type="submit" variant="primary" disabled={submitting}>
                {submitting ? "保存中..." : submitText}
              </Button>
            </div>
          </form>
        </div>
      ) : null}
    </dialog>,
    document.body,
  );
};

export default Modal;
