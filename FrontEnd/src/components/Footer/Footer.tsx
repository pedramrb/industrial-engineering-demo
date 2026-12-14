import { NavLink, useNavigate } from "react-router-dom";
import { siteConfig } from "../../data/siteConfig";
import "./Footer.css";

type Props = {
  onOpenConsult?: () => void;
  onOpenResume?: () => void;
  onOpenHire?: () => void;
};

export default function Footer({ onOpenConsult, onOpenResume, onOpenHire }: Props) {
  const navigate = useNavigate();


  return (
    <footer className="demoFooter" dir="rtl">
      <div className="demoFooter__inner">
        <div className="demoFooter__top">
          <div className="demoFooter__col">
            <div className="demoFooter__title">{siteConfig.nameFa}</div>
            <p className="demoFooter__text">
              اجرای پروژه های EPC با تمرکز بر کیفیت، زمان بندی و مستندسازی اجرایی.
            </p>

            <p className="demoFooter__text">{siteConfig.demoNotice}</p>
          </div>

          <div className="demoFooter__col">
            <div className="demoFooter__title">لینک سریع</div>
            <div className="demoFooter__links">
              <NavLink className="demoFooter__link" to="/">درباره ما</NavLink>
              <NavLink className="demoFooter__link" to="/activities">خدمات</NavLink>
              <NavLink className="demoFooter__link" to="/projects">پروژه ها</NavLink>
              <NavLink className="demoFooter__link" to="/gallery">گالری</NavLink>
              <NavLink className="demoFooter__link" to="/questions">پرسش‌ها</NavLink>
            </div>

            <div className="demoFooter__title demoFooter__title--mt">اقدامات سریع</div>
            <div className="demoFooter__actions">
              <button
                className="home__openBtn"
                onClick={() => (onOpenConsult ? onOpenConsult() : navigate("/"))}
              >
                درخواست مشاوره
              </button>

              <button
                className="home__openBtn home__openBtn--secondary"
                onClick={() =>
                  onOpenResume ? onOpenResume() : window.open("/files/demo-profile-fa.txt", "_blank")
                }
              >
                دانلود پروفایل نمونه
              </button>

              <button
                className="home__openBtn home__openBtn--secondary"
                onClick={() => (onOpenHire ? onOpenHire() : navigate("/"))}
              >
                درخواست استخدام
              </button>
            </div>
          </div>

          <div className="demoFooter__col">
            <div className="demoFooter__title">نسخه نمایشی</div>
            <p className="demoFooter__text">هیچ شبکه اجتماعی یا نشانی واقعی در این نمونه تنظیم نشده است.</p>
          </div>
        </div>

        <div className="demoFooter__bottom">
          <span>© {new Date().getFullYear()} دموی مهندسی — نمونه‌کار</span>
        </div>
      </div>
    </footer>
  );
}