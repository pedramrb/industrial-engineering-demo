import React, { useMemo, useRef, useState } from "react";
import "./stacked3DVerticalCarousel.css";

export type StackedCarouselItem = {
  id: number | string;
  title: string;
  subtitle?: string;
  emoji?: string;
  imageSrc?: string;
  alt?: string;
};

type Props = {
  items: StackedCarouselItem[];
  stepDurationSec?: number; // زمان جابه جایی هر آیتم
  slideChangePct?: number;  // نرمی ورود/خروج (درصد از کل سیکل)
  maxTiltDeg?: number;      // شدت افکت موس
  className?: string;
};

function Card({ item }: { item: StackedCarouselItem }) {
  return (
    <div className="s3dc__card">
      <div className="s3dc__head" aria-hidden="true">
        {item.imageSrc ? (
          <img
            className="s3dc__img"
            src={item.imageSrc}
            alt={item.alt ?? item.title}
            loading="lazy"
          />
        ) : (
          <span className="s3dc__emoji">{item.emoji ?? "✨"}</span>
        )}
      </div>

      <div className="s3dc__body">
        <p className="s3dc__title">{item.title}</p>
        {item.subtitle ? <p className="s3dc__subtitle">{item.subtitle}</p> : null}
      </div>
    </div>
  );
}

export default function Stacked3DVerticalCarousel({
  items,
  stepDurationSec = 3,
  slideChangePct = 3,
  maxTiltDeg = 2.5,
  className = "",
}: Props) {
  const sceneRef = useRef<HTMLDivElement | null>(null);

  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    tx: 0,
    ty: 0,
  });

  const totalDuration = Math.max(items.length, 1) * stepDurationSec;

  const keyframesCss = useMemo(() => {
    const n = Math.max(items.length, 1);
    const step = 100 / n;

    const p1 = slideChangePct;
    const p2 = step;
    const p3 = step + slideChangePct;
    const p4 = step * 2;
    const p5 = step * 2 + slideChangePct;
    const p6 = step * 3;
    const p7 = step * 3 + slideChangePct;

    const fmt = (v: number) => Number(v.toFixed(6));

    return `
@keyframes s3dc-vertical-cycle {
  0% {
    transform: translate3d(0, 170px, -220px) scale(0.72) rotateX(-14deg);
    opacity: 0;
    visibility: hidden;
    z-index: 0;
  }

  ${fmt(p1)}%, ${fmt(p2)}% {
    transform: translate3d(0, 118px, -130px) scale(0.84) rotateX(-8deg);
    opacity: 0.38;
    visibility: visible;
    z-index: 1;
  }

  ${fmt(p3)}%, ${fmt(p4)}% {
    transform: translate3d(0, 0, 0) scale(1) rotateX(0deg);
    opacity: 1;
    visibility: visible;
    z-index: 3;
  }

  ${fmt(p5)}%, ${fmt(p6)}% {
    transform: translate3d(0, -118px, -130px) scale(0.84) rotateX(8deg);
    opacity: 0.38;
    visibility: visible;
    z-index: 1;
  }

  ${fmt(p7)}% {
    transform: translate3d(0, -170px, -220px) scale(0.72) rotateX(14deg);
    opacity: 0;
    visibility: visible;
    z-index: 0;
  }

  100% {
    transform: translate3d(0, -170px, -220px) scale(0.72) rotateX(14deg);
    opacity: 0;
    visibility: hidden;
    z-index: 0;
  }
}`;
  }, [items.length, slideChangePct]);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = sceneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();

    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    setTilt({
      rx: -ny * maxTiltDeg,
      ry: nx * maxTiltDeg,
      tx: nx * 5,
      ty: ny * 5,
    });
  };

  const onMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 });
  };

  const getDelay = (index: number) => {
    const n = items.length;
    if (n <= 1) return 0;
    if (index === n - 1) return -2 * stepDurationSec; // مثل نسخه اصلی
    return (index - 1) * stepDurationSec;
  };

  return (
    <div className={`s3dc ${className}`}>
      <style>{keyframesCss}</style>

      <div
        ref={sceneRef}
        className="s3dc__scene"
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{
          transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(${tilt.tx}px, ${tilt.ty}px, 0)`,
        }}
      >
        <div className="s3dc__viewport">
          <div className="s3dc__stack">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="s3dc__item"
                style={{
                  animationName: "s3dc-vertical-cycle",
                  animationDuration: `${totalDuration}s`,
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                  animationDelay: `${getDelay(index)}s`,
                }}
              >
                <Card item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}