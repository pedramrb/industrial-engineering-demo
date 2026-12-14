import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Props<T> = {
  items: T[];
  direction: 1 | -1;
  speedPxPerSec: number;
  renderItem: (item: T) => React.ReactNode;
  onSelect?: (item: T) => void;
};

export default function GalleryCarousel<T extends { id: number }>({
  items,
  direction,
  speedPxPerSec,
  renderItem,
  onSelect,
}: Props<T>) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [repeatCount, setRepeatCount] = useState(12);

  const offsetRef = useRef(0);
  const lastTsRef = useRef<number | null>(null);

  const oneSetHeightRef = useRef(1);
  const initializedRef = useRef(false);

  const pointerDraggingRef = useRef(false);
  const lastYRef = useRef(0);

  const cellRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const repeatedItems = useMemo(() => {
    const out: T[] = [];
    for (let r = 0; r < repeatCount; r++) out.push(...items);
    return out;
  }, [items, repeatCount]);

  const applyTransform = useCallback(() => {
    if (!trackRef.current) return;
    trackRef.current.style.transform = `translateY(${offsetRef.current}px)`;
  }, []);

  const wrapOffset = useCallback(() => {
    const H = oneSetHeightRef.current;
    if (H <= 1) return;

    const mid = Math.floor(repeatCount / 2);

    // Pin the offset around the middle copy to keep both ends populated.
    let base = offsetRef.current + mid * H;

    // Normalize negative offsets using positive modulo.
    base = ((base % H) + H) % H;

    offsetRef.current = base - mid * H;
  }, [repeatCount]);

  const applyEdgeScaling = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return;

    const vpRect = vp.getBoundingClientRect();
    const centerY = vpRect.top + vpRect.height / 2;
    const maxDist = Math.max(1, vpRect.height / 2);

    for (const el of cellRefs.current.values()) {
      const r = el.getBoundingClientRect();
      const cy = r.top + r.height / 2;
      const dist01 = Math.min(1, Math.abs(cy - centerY) / maxDist);

      const scale = 0.78 + (1 - dist01) * 0.22;
      el.style.transform = `scale(${scale})`;
      el.style.opacity = String(0.55 + (1 - dist01) * 0.45);
    }
  }, []);

  const measure = useCallback(() => {
    const vp = viewportRef.current;
    const tr = trackRef.current;
    if (!vp || !tr) return;

    const totalH = tr.scrollHeight;
    const oneSet = Math.max(1, Math.floor(totalH / Math.max(1, repeatCount)));
    oneSetHeightRef.current = oneSet;

    // Repeat enough items to fill several viewport heights.
    const need = Math.max(12, Math.ceil((vp.clientHeight * 3) / oneSet) + 2);
    if (need !== repeatCount && need < 120) {
      setRepeatCount(need);
      return;
    }

    // Initialize at the middle copy so the infinite loop has no visible edge.
    if (!initializedRef.current) {
      const mid = Math.floor(repeatCount / 2);
      offsetRef.current = -mid * oneSet;
      wrapOffset();
      applyTransform();
      initializedRef.current = true;
    }
  }, [repeatCount, wrapOffset, applyTransform]);

  useEffect(() => {
    const t = window.setTimeout(measure, 80);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [measure, items.length]);

  useEffect(() => {
    const tr = trackRef.current;
    if (!tr) return;

    const ro = new ResizeObserver(() => measure());
    ro.observe(tr);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    let raf = 0;

    const tick = (ts: number) => {
      if (lastTsRef.current == null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;

      if (!pointerDraggingRef.current) {
        offsetRef.current += direction * speedPxPerSec * dt;
        wrapOffset();
        applyTransform();
      }

      applyEdgeScaling();
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [direction, speedPxPerSec, wrapOffset, applyTransform, applyEdgeScaling]);

  const manualShift = (dy: number) => {
    offsetRef.current += dy;
    wrapOffset();
    applyTransform();
    applyEdgeScaling();
  };

  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    manualShift(-e.deltaY);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('[draggable="true"]')) return;

    pointerDraggingRef.current = true;
    lastYRef.current = e.clientY;
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointerDraggingRef.current) return;
    const dy = e.clientY - lastYRef.current;
    lastYRef.current = e.clientY;
    manualShift(dy);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!pointerDraggingRef.current) return;
    pointerDraggingRef.current = false;
    (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
  };

  return (
    <div
      ref={viewportRef}
      className="vCarouselViewport"
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <div ref={trackRef} className="vCarouselTrack">
        {repeatedItems.map((it, idx) => {
          const key = `${it.id}-${idx}`;
          return (
            <div
              key={key}
              className="vCarouselCell"
              ref={(el) => {
                if (!el) {
                  cellRefs.current.delete(key);
                  return;
                }
                cellRefs.current.set(key, el);
              }}
              onClick={() => onSelect?.(it)}
            >
              {renderItem(it)}
            </div>
          );
        })}
      </div>
    </div>
  );
}