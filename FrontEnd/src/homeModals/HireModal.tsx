// src/components/HireModal/HireModal.tsx
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./hireModal.css";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function HireModal({ isOpen, onClose }: Props) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const [resumeName, setResumeName] = useState<string>("اختیاری");

  const conditions = useMemo(
    () => [
      "فقط اطلاعات فرضی وارد کنید؛ اطلاعات شما ارسال یا ذخیره نمی‌شود.",
      "اگر رزومه ندارید، می توانید فعلا فایل ارسال نکنید و فقط توضیحات را وارد کنید.",
      "فرمت های قابل قبول برای رزومه: PDF, DOCX",
      "فرم به هیچ سامانه استخدامی متصل نیست.",
      "ارسال این فرم به معنی پذیرش قطعی نیست و صرفا جهت بررسی اولیه است.",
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

    // فوکوس روی دکمه بستن برای دسترسی بهتر
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(focusTimer);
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

  const handleFileChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0];
    setResumeName(file ? file.name : "اختیاری");
  };

  // Portal avoids clipping by the parent carousel and modal stacking contexts.
  return createPortal(
    <div className="hm" role="dialog" aria-modal="true" onMouseDown={handleBackdropMouseDown}>
      <div className="hm__content" onMouseDown={(e) => e.stopPropagation()}>
        <button
          ref={closeBtnRef}
          className="hm__closeBtn"
          type="button"
          aria-label="بستن"
          onClick={onClose}
        >
          <span className="hm__closeIcon" aria-hidden="true">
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

        {/* اسکرول فقط اینجا */}
        <div className="hm__scrollOuter">
          <div className="hm__scrollInner">
            {/* ستون راست: شرایط */}
            <section className="hm__card hm__card--right">
              <h2 className="hm__title">شرایط و توضیحات درخواست استخدام</h2>

              <div className="hm__list">
                {conditions.map((t, i) => (
                  <div className="hm__item" key={i}>
                    {t}
                  </div>
                ))}
              </div>

              <p className="hm__note">
                این فرم فقط برای نمایش رابط کاربری ساخته شده است.
              </p>
            </section>

            {/* ستون چپ: فرم */}
            <section className="hm__card hm__card--left">
              <h2 className="hm__title">فرم درخواست استخدام</h2>

              <form className="hm__form" onSubmit={handleSubmit}>
                <div className="hm__grid2">
                  <label className="hm__label">
                    <span className="hm__labelText">نام و نام خانوادگی</span>
                    <input className="hm__input" type="text" placeholder="نام نمونه" />
                  </label>

                  <label className="hm__label">
                    <span className="hm__labelText">شهر محل سکونت</span>
                    <input className="hm__input" type="text" placeholder="شهر نمونه" />
                  </label>
                </div>

                <div className="hm__grid2">
                  <label className="hm__label">
                    <span className="hm__labelText">ایمیل</span>
                    <input className="hm__input" type="email" placeholder="name@example.com" dir="ltr" />
                  </label>

                  <label className="hm__label">
                    <span className="hm__labelText">شماره تماس</span>
                    <input className="hm__input" type="tel" placeholder="شماره فرضی" dir="ltr" />
                  </label>
                </div>

                <label className="hm__label">
                  <span className="hm__labelText">تحصیلات</span>
                  <input className="hm__input" type="text" placeholder="مثال: کارشناسی مهندسی مکانیک" />
                </label>

                <label className="hm__label">
                  <span className="hm__labelText">توضیحات مختصر درباره خودتان</span>
                  <textarea
                    className="hm__textarea"
                    placeholder="چند خط درباره تجربه کاری، مهارت ها، حوزه علاقه و زمان بندی همکاری بنویسید..."
                    rows={5}
                  />
                </label>

                <div className="hm__label">
                  <span className="hm__labelText">ارسال رزومه</span>

                  <label className="hm__file">
                    <input
                      className="hm__fileInput"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                    />
                    <span className="hm__fileFake">
                      <span>انتخاب فایل رزومه</span>
                      <span className="hm__fileHint">{resumeName}</span>
                    </span>
                  </label>
                </div>

                <label className="hm__checkRow">
                  <input className="hm__checkbox" type="checkbox" />
                  <span className="hm__checkText">آگاه هستم که این فرم فقط نمایشی است</span>
                </label>

                <button className="hm__submitBtn" type="submit">
                  آزمایش فرم
                </button>

                <p className="hm__tinyHint">
                  اطلاعات و فایل‌ها به هیچ سروری ارسال نمی‌شوند.
                </p>
              </form>
            </section>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}