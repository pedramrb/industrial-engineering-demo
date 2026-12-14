import type { GalleryType } from "../../types/gallery";
import React, { useRef, useState } from "react";

type GalleryProps = Pick<GalleryType, "image_src" | "image_alt"> & {
  draggable?: boolean;
  onDragStart?: React.DragEventHandler<HTMLDivElement>;
};

export default function GalleryCard({ image_src, image_alt, draggable, onDragStart }: GalleryProps) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  // اندازه کارت را از CSS می گیریم (نه عدد ثابت)
  const setVars = (vars: Record<string, string | number>) => {
    const el = innerRef.current;
    if (!el) return;
    for (const [k, v] of Object.entries(vars)) {
      el.style.setProperty(k, String(v));
    }
  };

  const reset = () => {
    setVars({
      "--rX": 0,
      "--rY": 0,
      "--bX": "50%",
      "--bY": "80%",
    });
    setActive(false);
  };

  const onMove = (e: React.PointerEvent) => {
    const el = innerRef.current;
    if (!el) return;

    // اگر در حال drag HTML5 هستیم، tilt را تغییر نده
    if (draggable && (e.buttons === 1)) return;

    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    const w = rect.width;
    const h = rect.height;

    // همان منطق کد تو، نسخه normal
    const X = (-(offsetX - w / 2) / 3) / 3;
    const Y = ((offsetY - h / 2) / 3) / 3;

    setVars({
      "--rY": X.toFixed(2),
      "--rX": Y.toFixed(2),
      "--bY": `${80 - Number((X / 4).toFixed(2))}%`,
      "--bX": `${50 - Number((Y / 4).toFixed(2))}%`,
    });

    if (!active) setActive(true);
  };

  return (
    <div className="front">
      <div
        ref={innerRef}
        className={`inner tiltCard ${active ? "tiltActive" : ""}`}
        draggable={draggable}
        onDragStart={onDragStart}
        onPointerMove={onMove}
        onPointerEnter={() => setActive(true)}
        onPointerLeave={reset}
      >
        <img className="bg-img" src={image_src} alt={image_alt} draggable={false} />
      </div>
    </div>
  );
}
