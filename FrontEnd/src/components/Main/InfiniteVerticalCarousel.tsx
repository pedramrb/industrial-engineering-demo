import React, { useMemo, useRef, useState } from "react";
import "./infiniteVerticalCarousel.css";

export type CarouselItemData = {
  id: number | string;
  title: string;
  subtitle?: string;
  emoji?: string;
  imageSrc?: string;
  alt?: string;
};

type Props = {
  items: CarouselItemData[];
  durationSec?: number; // سرعت کلی چرخش
  className?: string;
  maxTiltDeg?: number; // شدت افکت 3D
};

function CarouselCard({ item }: { item: CarouselItemData }) {
  return (
    <div className="vcarousel-card">
      <div className="vcarousel-card__head" aria-hidden="true">
        {item.imageSrc ? (
          <img
            src={item.imageSrc}
            alt={item.alt ?? item.title}
            className="vcarousel-card__img"
            loading="lazy"
          />
        ) : (
          <span className="vcarousel-card__emoji">{item.emoji ?? "✨"}</span>
        )}
      </div>

      <div className="vcarousel-card__body">
        <p className="vcarousel-card__title">{item.title}</p>
        {item.subtitle ? <p className="vcarousel-card__subtitle">{item.subtitle}</p> : null}
      </div>
    </div>
  );
}

export default function InfiniteVerticalCarousel({
  items,
  durationSec = 22,
  className = "",
  maxTiltDeg = 3,
}: Props) {
  const sceneRef = useRef<HTMLDivElement | null>(null);

  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    translateX: 0,
    translateY: 0,
  });

  // برای loop بی نهایت، یک گروه را دو بار پشت سر هم می گذاریم
  const duplicated = useMemo(() => [...items, ...items], [items]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = sceneRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();

    // نرمال سازی بین -1 تا 1
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    // افکت خیلی ملایم
    const rotateY = x * maxTiltDeg;
    const rotateX = -y * maxTiltDeg;

    // کمی جابه جایی نرم برای حس عمق
    const translateX = x * 4;
    const translateY = y * 4;

    setTilt({ rotateX, rotateY, translateX, translateY });
  };

  const handleMouseLeave = () => {
    setTilt({
      rotateX: 0,
      rotateY: 0,
      translateX: 0,
      translateY: 0,
    });
  };

  return (
    <div className={`vcarousel ${className}`}>
      <div
        ref={sceneRef}
        className="vcarousel__scene"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translate3d(${tilt.translateX}px, ${tilt.translateY}px, 0)`,
        }}
      >
        <div
          className="vcarousel__viewport"
          style={{ "--vcarousel-duration": `${durationSec}s` } as React.CSSProperties}
        >
          <div className="vcarousel__track">
            {/* گروه اول */}
            <div className="vcarousel__group">
              {items.map((item) => (
                <CarouselCard key={`g1-${item.id}`} item={item} />
              ))}
            </div>

            {/* گروه دوم برای loop بی نهایت */}
            <div className="vcarousel__group" aria-hidden="true">
              {duplicated.slice(items.length).map((item) => (
                <CarouselCard key={`g2-${item.id}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}