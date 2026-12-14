import React, { useEffect, useMemo, useRef, useState } from "react";
import "./continuous3DVerticalCarousel.css";

export type Carousel3DItem = {
  id: number | string;
  title: string;
  subtitle?: string;
  emoji?: string;
  imageSrc?: string;
  alt?: string;
};

type Props = {
  items: Carousel3DItem[];
  height?: number;
  speedPxPerSec?: number;
  itemStep?: number;
  maxTiltDeg?: number;
  className?: string;

  pauseOnHover?: boolean;
};

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

// Wrap to the closest copy of a card for a seamless vertical loop.
function wrapSigned(value: number, total: number) {
  if (total <= 0) return 0;
  const half = total / 2;
  const wrapped = (((value + half) % total) + total) % total;
  return wrapped - half;
}

function Card({ item }: { item: Carousel3DItem }) {
  return (
    <div className="c3dvc-card">
      <div className="c3dvc-card__head" aria-hidden="true">
        {item.imageSrc ? (
          <img
            className="c3dvc-card__img"
            src={item.imageSrc}
            alt={item.alt ?? item.title}
            loading="lazy"
          />
        ) : (
          <span className="c3dvc-card__emoji">{item.emoji ?? "✨"}</span>
        )}
      </div>

      <div className="c3dvc-card__body">
        <p className="c3dvc-card__title">{item.title}</p>
        {item.subtitle ? <p className="c3dvc-card__subtitle">{item.subtitle}</p> : null}
      </div>
    </div>
  );
}

export default function Continuous3DVerticalCarousel({
  items,
  height = 560,
  speedPxPerSec = 42,
  itemStep = 150,
  maxTiltDeg = 2.2,
  className = "",
  pauseOnHover = false,
}: Props) {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);

  const [paused, setPaused] = useState(false);
  const [offset, setOffset] = useState(0);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });

  const loopLength = Math.max(items.length, 1) * itemStep;

  useEffect(() => {
    // Advance by elapsed time, not frame count, for refresh-rate-independent motion.
    const tick = (ts: number) => {
      if (lastTsRef.current == null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;

      if (!paused && items.length > 0) {
        setOffset((prev) => {
          const next = prev + speedPxPerSec * dt;
          return loopLength > 0 ? next % loopLength : next;
        });
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      lastTsRef.current = null;
    };
  }, [paused, speedPxPerSec, loopLength, items.length]);

  const positionedItems = useMemo(() => {
    const visiblePad = itemStep * 1.8;
    const halfViewport = height / 2;
    const total = loopLength;

    return items.map((item, index) => {
      const raw = index * itemStep - offset;
      const y = wrapSigned(raw, total);

      const absY = Math.abs(y);
      const d = absY / itemStep;

      const scale = 1 - clamp(d * 0.14, 0, 0.34);
      const opacity = 1 - clamp(Math.pow(d / 2.35, 1.35), 0, 0.88);
      const z = 180 - clamp(absY * 1.2, 0, 300);
      const rotateX = clamp((y / itemStep) * 7.5, -12, 12);
      const blur = clamp((d - 0.8) * 1.0, 0, 2.2);

      const isNearViewport = absY <= halfViewport + visiblePad;

      return {
        item,
        y,
        absY,
        scale,
        opacity,
        z,
        rotateX,
        blur,
        isNearViewport,
        zIndex: 1000 - Math.round(absY),
      };
    });
  }, [items, offset, itemStep, height, loopLength]);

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

  return (
    <div className={`c3dvc ${className}`}>
      <div
        ref={sceneRef}
        className="c3dvc__scene"
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(${tilt.tx}px, ${tilt.ty}px, 0)`,
        }}
      >
        <div
          className="c3dvc__viewport"
          style={{ height }}
          onMouseEnter={() => {
            if (pauseOnHover) setPaused(true);
          }}
          onMouseLeave={() => {
            if (pauseOnHover) setPaused(false);
          }}
        >
          <div className="c3dvc__stack">
            {positionedItems.map((p) => (
              <div
                key={p.item.id}
                className="c3dvc__item"
                style={{
                  opacity: p.isNearViewport ? p.opacity : 0,
                  visibility: p.isNearViewport ? "visible" : "hidden",
                  zIndex: p.zIndex,
                  filter: `blur(${p.blur}px)`,
                  transform: `translate(-50%, -50%) translate3d(0, ${p.y}px, ${p.z}px) rotateX(${p.rotateX}deg) scale(${p.scale})`,
                }}
              >
                <Card item={p.item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}