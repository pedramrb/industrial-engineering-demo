// src/components/ui/Modal.tsx
import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import "./Modal.css";

type ModalProps = {
  open: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({ open, title, onClose, children }: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="demo-modal__backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="demo-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="demo-modal__header">
          <div className="demo-modal__title" id={title ? titleId : undefined}>
            {title}
          </div>

          <button
            type="button"
            className="demo-modal__close"
            onClick={onClose}
            aria-label="بستن"
            title="بستن"
          >
            ×
          </button>
        </div>

        <div className="demo-modal__body">{children}</div>
      </div>
    </div>,
    document.body
  );
}