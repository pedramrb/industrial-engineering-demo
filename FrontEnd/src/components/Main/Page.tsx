import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import ImageCarousel from "./ImageCarousel";
import ConsultModal from "../../homeModals/ConsultModal";
import ResumeModal from "../../homeModals/ResumeModal";
import HireModal from "../../homeModals/HireModal";

import StatsBubbles from "./StatsBubbles";
import Footer from "../Footer/Footer";
import RevealOnScroll from "../animations/RevealOnScroll";

import Continuous3DVerticalCarousel from "./Continuous3DVerticalCarousel";
import type { Carousel3DItem } from "./Continuous3DVerticalCarousel";

import { siteConfig } from "../../data/siteConfig";
import "./page.css";

export default function Home() {
  const navigate = useNavigate();

  const [consultOpen, setConsultOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);

  const stats = useMemo(
    () => [
      { icon: "camera" as const, value: 8, label: "پروژه‌های در دست اجرا (نمونه)" },
      { icon: "cup" as const, value: 12, label: "نیروی انسانی (فرضی)" },
      { icon: "smile" as const, value: 6, label: "مشتریان (فرضی)" },
      { icon: "briefcase" as const, value: 15, label: "پروژه‌های نمونه تکمیل‌شده" },
    ],
    []
  );

  const certificates: Carousel3DItem[] = useMemo(
    () => [
      {
        id: 1,
        title: "نمونه A",
        subtitle: "Quality Management",
        imageSrc: "/images/demo/certificate.png",
        alt: "نمونه A",
      },
      {
        id: 2,
        title: "نمونه B",
        subtitle: "Environmental Management",
        imageSrc: "/images/demo/certificate.png",
        alt: "نمونه B",
      },
      {
        id: 3,
        title: "نمونه C",
        subtitle: "OH&S Management",
        imageSrc: "/images/demo/certificate.png",
        alt: "نمونه C",
      },
      {
        id: 4,
        title: "نمونه D",
        subtitle: "Safety Standards",
        imageSrc: "/images/demo/certificate.png",
        alt: "نمونه D",
      },
    ],
    []
  );

  const partners: Carousel3DItem[] = useMemo(
    () => [
      {
        id: 101,
        title: "کارفرما 1",
        subtitle: "Employer",
        imageSrc: "/images/demo/partner.png",
        alt: "Employer 1",
      },
      {
        id: 102,
        title: "کارفرما 2",
        subtitle: "Employer",
        imageSrc: "/images/demo/partner.png",
        alt: "Employer 2",
      },
      {
        id: 103,
        title: "همکار 1",
        subtitle: "Partner",
        imageSrc: "/images/demo/partner.png",
        alt: "Partner 1",
      },
      {
        id: 104,
        title: "همکار 2",
        subtitle: "Partner",
        imageSrc: "/images/demo/partner.png",
        alt: "Partner 2",
      },
      {
        id: 105,
        title: "کارفرما 3",
        subtitle: "Employer",
        imageSrc: "/images/demo/partner.png",
        alt: "Employer 3",
      },
      {
        id: 106,
        title: "همکار 3",
        subtitle: "Partner",
        imageSrc: "/images/demo/partner.png",
        alt: "Partner 3",
      },
    ],
    []
  );

  return (
    <div className="home" dir="rtl">
      <Navbar
        onOpenConsult={() => setConsultOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenHire={() => setHireOpen(true)}
        renderBuiltInModals={false}
      />

      <main className="home__main">
        <section className="home__hero">
          <div className="home__heroMedia">
            <ImageCarousel showTopNav={false} />
          </div>
          <div className="home__heroOverlay" aria-hidden="true" />
        </section>

        <section className="home__section">
          <RevealOnScroll className="home__reveal--right">
            <div className="home__glass home__glass--right">
              <h2 className="home__title">{siteConfig.nameFa}</h2>
              <p className="home__text">{siteConfig.demoNotice}</p>
              <p className="home__subtitle">EPC با تمرکز بر کیفیت، زمان و شفافیت اجرایی</p>
              <p className="home__text">
                این نمونه‌کار فرایند معرفی خدمات EPC، از طراحی و تأمین تجهیزات تا اجرا و راه‌اندازی را به صورت نمایشی ارائه می‌کند.
              </p>
            </div>
          </RevealOnScroll>
        </section>

        <section className="home__section">
          <RevealOnScroll className="home__reveal--center" delay={0.04}>
            <div className="home__glass home__glass--center">
              <h2 className="home__title">چرا ما</h2>
              <ul className="home__bullets">
                <li>نمایش فرایند پروژه‌های فرضی EPC و تحویل مرحله به مرحله با مستندسازی کامل</li>
                <li>تیم فنی چند تخصصی و مدیریت یکپارچه از مهندسی تا اجرا</li>
                <li>کنترل کیفیت سخت گیرانه، تست و راه اندازی با چک لیست های اجرایی</li>
                <li>شفافیت در زمان بندی، گزارش دهی منظم و پاسخگویی سریع</li>
                <li>تامین تجهیزات از برندهای معتبر و انتخاب فنی مبتنی بر شرایط سایت</li>
              </ul>
            </div>
          </RevealOnScroll>
        </section>

        <section className="home__section">
          <RevealOnScroll className="home__reveal--left" delay={0.06}>
            <div className="home__glass home__glass--left">
              <h2 className="home__title">درباره شرکت</h2>
              <p className="home__text">
                این وب‌سایت یک نمونه‌کار فرانت‌اند برای معرفی فعالیت‌های مهندسی صنعتی است. کارت‌ها، آمار، گالری و فرم‌ها صرفاً برای نمایش رابط کاربری طراحی شده‌اند.
              </p>

              <div className="home__inlineActions">
                <button className="home__openBtn" onClick={() => setConsultOpen(true)}>
                  درخواست مشاوره و برآورد
                </button>

                <button
                  className="home__openBtn home__openBtn--secondary"
                  onClick={() => navigate("/projects")}
                >
                  مشاهده پروژه ها
                </button>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        <section className="home__section">
          <RevealOnScroll className="home__reveal--center home__statsClip" delay={0.05}>
            <StatsBubbles items={stats} />
          </RevealOnScroll>
        </section>

        <section className="home__section">
          <RevealOnScroll className="demoCarousels home__reveal--center" delay={0.06}>
            <div className="demoCarousels__wrap">
              <div className="demoCarousels__panel">
                <div className="demoCarousels__head">
                  <div className="demoCarousels__title">گواهینامه‌های نمونه</div>
                  <div className="demoCarousels__sub">استانداردها و گواهینامه‌های نمونهی اجرایی</div>
                </div>

                <div className="demoCarousels__viewport">
                  <Continuous3DVerticalCarousel
                    className="demoCarousels__carousel"
                    items={certificates}
                    pauseOnHover={false}
                    height={420}
                    itemStep={135}
                    speedPxPerSec={26}
                    maxTiltDeg={1.4}
                  />
                </div>
              </div>

              <div className="demoCarousels__panel">
                <div className="demoCarousels__head">
                  <div className="demoCarousels__title">همکاران و کارفرمایان</div>
                  <div className="demoCarousels__sub">همه نام‌ها و نشان‌ها فرضی هستند</div>
                </div>

                <div className="demoCarousels__viewport">
                  <Continuous3DVerticalCarousel
                    className="demoCarousels__carousel"
                    items={partners}
                    pauseOnHover={false}
                    height={420}
                    itemStep={135}
                    speedPxPerSec={22}
                    maxTiltDeg={1.4}
                  />
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        <section className="home__section home__section--cta">
          <RevealOnScroll className="home__reveal--center" delay={0.06}>
            <div className="home__glass home__glass--center home__ctaBox">
              <h2 className="home__title">آماده اید پروژه را شروع کنیم؟</h2>
              <p className="home__text">
                نمونه فرم درخواست مشاوره را امتحان کنید؛ هیچ فایل یا اطلاعاتی به سرور ارسال نمی‌شود.
              </p>

              <button className="home__openBtn" onClick={() => setConsultOpen(true)}>
                ارسال نقشه و درخواست مشاوره
              </button>
            </div>
          </RevealOnScroll>
        </section>
      </main>

      <Footer
        onOpenConsult={() => setConsultOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenHire={() => setHireOpen(true)}
      />

      <ConsultModal isOpen={consultOpen} onClose={() => setConsultOpen(false)} />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <HireModal isOpen={hireOpen} onClose={() => setHireOpen(false)} />
    </div>
  );
}