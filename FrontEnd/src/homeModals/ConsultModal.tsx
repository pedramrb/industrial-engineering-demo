import { useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import "./consultModal.css";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ConsultModal({ isOpen, onClose }: Props) {

  const conditions = useMemo(
    () => [
      "تنها از اطلاعات فرضی استفاده کنید؛ هیچ داده‌ای ارسال نمی‌شود.",
      "فرمت های رایج نقشه قابل ارسال است (PDF, DWG, JPG, PNG).",
      "در صورت نداشتن فایل نقشه، می توانید فقط توضیحات را وارد کنید.",
      "اگر توضیحات ندارید، فیلد مربوطه را خالی بگذارید.",
    ],
    []
  );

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
    if (e.target === e.currentTarget) onClose();
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    // Demo only: prevent submission; never upload files or send personal data.
    window.alert("نسخه نمایشی: هیچ داده‌ای ارسال نشد.");
    onClose();
  };

  // Portal avoids clipping by the parent carousel and modal stacking contexts.
  return createPortal(
    <div className="cm" role="dialog" aria-modal="true" onMouseDown={handleBackdropMouseDown}>
      <button className="cm__closeBtn" type="button" aria-label="بستن" onClick={onClose}>
        <span className="cm__closeIcon" aria-hidden="true">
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

      <div className="cm__content" onMouseDown={(e) => e.stopPropagation()}>
        <section className="cm__card cm__card--right">
          <h2 className="cm__title">شرایط لازم برای آزمایش فرم</h2>

          <div className="cm__list">
            {conditions.map((t, i) => (
              <div className="cm__item" key={i}>
                {t}
              </div>
            ))}
          </div>
        </section>

        <section className="cm__card cm__card--left">
          <h2 className="cm__title">ارسال نقشه و درخواست مشاوره</h2>

          <form className="cm__form" onSubmit={handleSubmit}>
            <label className="cm__label">
              <span className="cm__labelText">شماره تماس</span>
              <input className="cm__input" type="tel" placeholder="شماره فرضی" />
            </label>

            <div className="cm__label">
              <span className="cm__labelText">ارسال فایل</span>

              <label className="cm__file">
                <input className="cm__fileInput" type="file" />
                <span className="cm__fileFake">
                  انتخاب فایل
                  <span className="cm__fileHint">اختیاری</span>
                </span>
              </label>
            </div>

            <label className="cm__label">
              <span className="cm__labelText">توضیحات برای دریافت مشاوره</span>
              <textarea
                className="cm__textarea"
                placeholder="نیاز پروژه، ابعاد، محل اجرا، زمان بندی و هر نکته ای که مهم است..."
                rows={5}
              />
            </label>

            <p className="cm__note">
              نقشه خود را جهت بررسی ارسال نمایید.
              <br />
              این فرم نمایشی است و اطلاعات ذخیره یا ارسال نمی‌شود.
              <br />
              درصورت نداشتن فایل نقشه یا توضیحات، فیلد مربوطه را خالی رها کنید.
            </p>

            <button className="cm__submitBtn" type="submit">
              آزمایش فرم
            </button>
          </form>
        </section>
      </div>
    </div>,
    document.body
  );
}