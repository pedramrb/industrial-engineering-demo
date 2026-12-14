// src/components/navbar/Navbar.tsx
import { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Modal from "./Modal";
import ConsultModal from "../../homeModals/ConsultModal";
import ResumeModal from "../../homeModals/ResumeModal";
import HireModal from "../../homeModals/HireModal";
import { siteConfig } from "../../data/siteConfig";
import "./Navbar.css";

type ActiveModal = null | "resume" | "consult" | "hire" | "email" | "whatsapp";

type NavbarProps = {
  onOpenConsult?: () => void;
  onOpenResume?: () => void;
  onOpenHire?: () => void;
  renderBuiltInModals?: boolean;
};

const COMPANY_NAME_FA = siteConfig.nameFa;
const COMPANY_EMAIL = siteConfig.email;

function EmailIcon(props: { size?: number }) {
  const s = props.size ?? 18;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"
      />
    </svg>
  );
}

function WhatsappIcon(props: { size?: number }) {
  const s = props.size ?? 18;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.16 6.42 2.16 11.88c0 1.97.58 3.8 1.58 5.33L2 22l4.92-1.66a9.8 9.8 0 0 0 5.12 1.42c5.46 0 9.88-4.42 9.88-9.88C21.92 6.42 17.5 2 12.04 2Zm5.7 14.21c-.24.68-1.2 1.24-1.95 1.4-.5.11-1.16.2-3.75-.8-3.31-1.27-5.44-4.42-5.6-4.63-.16-.21-1.35-1.8-1.35-3.44 0-1.64.86-2.45 1.16-2.79.3-.34.65-.43.86-.43h.62c.2 0 .48-.07.75.57.28.68.95 2.34 1.03 2.51.08.17.13.37.02.58-.11.21-.17.34-.34.52-.17.18-.36.4-.51.54-.17.17-.34.35-.15.69.2.34.88 1.45 1.88 2.34 1.29 1.15 2.38 1.51 2.72 1.68.34.17.54.14.74-.09.2-.24.85-.99 1.08-1.33.23-.34.45-.28.75-.17.3.11 1.93.91 2.26 1.08.33.17.55.25.63.39.08.14.08.79-.16 1.47Z"
      />
    </svg>
  );
}

export default function Navbar({
  onOpenConsult,
  onOpenResume,
  onOpenHire,
  renderBuiltInModals = true,
}: NavbarProps) {
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const [consultOpen, setConsultOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);

  // لوگوی سمت چپ (آپلود محلی برای نمایش)
  const [logoUrl, setLogoUrl] = useState<string>("/images/demo/logo.png");

  const menuItems = useMemo(
    () => [
      { label: "گالری", to: "/gallery" },
      { label: "فعالیت های شرکت", to: "/activities" },
      { label: "سوالات", to: "/questions" },
      { label: "پروژه های شرکت", to: "/projects" },
    ],
    []
  );


  // Throttle scroll-driven state updates to one update per animation frame.
  useEffect(() => {
  let raf = 0;

  const getScrollTop = () => {
    const se = document.scrollingElement as HTMLElement | null;
    return (
      window.scrollY ||
      se?.scrollTop ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0
    );
  };

  const onScroll = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      setScrolled(getScrollTop() > 18);
    });
  };

  onScroll();

  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("scroll", onScroll, { passive: true, capture: true });

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("scroll", onScroll, true);
  };
}, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  useEffect(() => {
    return () => {
      if (logoUrl?.startsWith("blob:")) URL.revokeObjectURL(logoUrl);
    };
  }, [logoUrl]);

  const goHomeTop = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openModal = (m: ActiveModal) => setActiveModal(m);
  const closeModal = () => setActiveModal(null);

  const onMenuItemClick = (to: string) => {
    setMenuOpen(false);
    navigate(to);
  };

  const openConsult = () => {
    if (onOpenConsult) return onOpenConsult();
    setConsultOpen(true);
  };

  const openResume = () => {
    if (onOpenResume) return onOpenResume();
    setResumeOpen(true);
  };

  const openHire = () => {
    if (onOpenHire) return onOpenHire();
    setHireOpen(true);
  };


  const onLogoChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (logoUrl.startsWith("blob:")) URL.revokeObjectURL(logoUrl);
    const next = URL.createObjectURL(file);
    setLogoUrl(next);
  };

  return (
    <>
      <header className={`demo-navbar ${scrolled ? "demo-navbar--scrolled" : ""}`} dir="rtl">
        <div className="demo-navbar__inner">
          <div className="demo-navbar__row">
            {/* راست: برند (فقط نام) */}
            <button
              type="button"
              className="demo-brand"
              onClick={goHomeTop}
              aria-label="رفتن به صفحه اصلی"
            >
              <span className="demo-brand__name">{COMPANY_NAME_FA}</span>
            </button>

            {/* وسط: لینک ها + منوی دراپ داون برای موبایل */}
            <nav className="demo-nav" aria-label="منوی اصلی">
              <div className="demo-navlinks">
                {menuItems.map((it) => (
                  <NavLink
                    key={it.to}
                    to={it.to}
                    className={({ isActive }) => `demo-nav__link ${isActive ? "is-active" : ""}`}
                  >
                    {it.label}
                  </NavLink>
                ))}
              </div>

              <div className="demo-dropdown" ref={menuRef}>
                <button
                  type="button"
                  className={`demo-nav__btn demo-menuBtn ${menuOpen ? "is-active" : ""}`}
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                >
                  منو
                  <span className={`demo-caret ${menuOpen ? "is-open" : ""}`}>▾</span>
                </button>

                {menuOpen && (
                  <div className="demo-dropdown__menu" role="menu">
                    {menuItems.map((it) => (
                      <button
                        key={it.to}
                        type="button"
                        className="demo-dropdown__item"
                        onClick={() => onMenuItemClick(it.to)}
                        role="menuitem"
                      >
                        {it.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* چپ: لوگو + اکشن ها */}
            <div className="demo-left">
              <label className="demo-logoSlot" title="آپلود لوگو">
                <img
                  className="demo-logoSlot__img"
                  src={logoUrl}
                  alt="لوگو شرکت"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.opacity = "0.35";
                  }}
                />
                <input
                  className="demo-logoSlot__input"
                  type="file"
                  accept="image/*"
                  onChange={onLogoChange}
                />
              </label>

              <div className="demo-actions">
                <button
                  type="button"
                  className="demo-iconbtn"
                  onClick={() => openModal("email")}
                  aria-label="ایمیل"
                  title="ایمیل"
                >
                  <EmailIcon />
                </button>

                <button
                  type="button"
                  className="demo-iconbtn"
                  onClick={() => openModal("whatsapp")}
                  aria-label="واتساپ"
                  title="واتساپ"
                >
                  <WhatsappIcon />
                </button>


                <button className="home__openBtn home__openBtn--secondary" onClick={openResume}>
                  رزومه
                </button>

                <button className="home__openBtn" onClick={openConsult}>
                  مشاوره
                </button>

                <button className="home__openBtn home__openBtn--secondary" onClick={openHire}>
                  استخدام
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {renderBuiltInModals && (
        <>
          <ConsultModal isOpen={consultOpen} onClose={() => setConsultOpen(false)} />
          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
          <HireModal isOpen={hireOpen} onClose={() => setHireOpen(false)} />
        </>
      )}

      <Modal open={activeModal === "email"} title="ایمیل نمونه" onClose={closeModal}>
        <p dir="ltr">{COMPANY_EMAIL}</p>
        <p>{siteConfig.demoNotice}</p>
      </Modal>
      <Modal open={activeModal === "whatsapp"} title="واتساپ (نمایشی)" onClose={closeModal}>
        <p>ارتباط خارجی در نسخه نمونه غیرفعال است.</p>
      </Modal>
    </>
  );
}