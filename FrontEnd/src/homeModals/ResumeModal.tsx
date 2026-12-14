import { useEffect } from "react";
import { createPortal } from "react-dom";
import "./resumeModal.css";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ResumeModal({ isOpen, onClose }: Props) {

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropMouseDown: React.MouseEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    if (e.target === e.currentTarget) onClose();
  };

  // Portal avoids clipping by the parent carousel and modal stacking contexts.
  return createPortal(
    <div className="rm" role="dialog" aria-modal="true" onMouseDown={handleBackdropMouseDown}>
        <div className="rm__content" onMouseDown={(e) => e.stopPropagation()}>
        <button className="rm__closeBtn" type="button" aria-label="بستن" onClick={onClose}>
            <span className="rm__closeIcon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                />
            </svg>
            </span>
        </button>

        <h2 className="rm__title">دانلود پروفایل نمونه</h2>

        <div className="rm__buttons">
            <a className="rm__btn" href="/files/demo-profile-fa.txt" download>
            <span className="rm__btnTop">فارسی</span>
            <span className="rm__btnMain">پروفایل نمونه</span>
            </a>

            <a className="rm__btn" href="/files/demo-profile-en.txt" download>
            <span className="rm__btnTop" dir="ltr">English</span>
            <span className="rm__btnMain">پروفایل نمونه</span>
            </a>
        </div>

        <p className="rm__hint">
            جهت دانلود کلیک نمایید
        </p>
        </div>
    </div>,
    document.body
    );
}