import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./StatsBubbles.css";

gsap.registerPlugin(ScrollTrigger);

type IconName = "camera" | "cup" | "smile" | "briefcase";

export type StatItem = {
  icon: IconName;
  value: number;
  label: string;
};

type Props = {
  items: StatItem[];
};

function Icon({ name }: { name: IconName }) {
  const common = {
    width: 44,
    height: 44,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
  };

  if (name === "camera") {
    return (
      <svg {...common}>
        <path
          fill="currentColor"
          d="M9 3 7.2 5H5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3h-2.2L15 3H9Zm3 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"
        />
      </svg>
    );
  }

  if (name === "cup") {
    return (
      <svg {...common}>
        <path
          fill="currentColor"
          d="M4 4h14v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V4Zm15 1h1a2 2 0 0 1 0 4h-1V5ZM7 13h8v2H7v-2Zm-1 4h10v2H6v-2Z"
        />
      </svg>
    );
  }

  if (name === "smile") {
    return (
      <svg {...common}>
        <path
          fill="currentColor"
          d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2Zm-4 8a1.2 1.2 0 1 1 0-2.4A1.2 1.2 0 0 1 8 10Zm8 0a1.2 1.2 0 1 1 0-2.4A1.2 1.2 0 0 1 16 10Zm-8.15 3.35a.9.9 0 0 1 1.27 0A4.1 4.1 0 0 0 12 14.8a4.1 4.1 0 0 0 2.88-1.45.9.9 0 1 1 1.27 1.27A5.9 5.9 0 0 1 12 16.6a5.9 5.9 0 0 1-4.15-1.98.9.9 0 0 1 0-1.27Z"
        />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path
        fill="currentColor"
        d="M10 4h4v2h3a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h3V4Zm-3 6h10v2H7v-2Zm0 4h10v2H7v-2Z"
      />
    </svg>
  );
}

export default function StatsBubbles({ items }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const wrapRefs = useRef<Array<HTMLDivElement | null>>([]);
  const numberRefs = useRef<Array<HTMLDivElement | null>>([]);
  const labelRefs = useRef<Array<HTMLDivElement | null>>([]);

  const prefersReduced = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const palette = useMemo(
    () => [
      "rgba(244, 68, 68, 0.55)",
      "rgba(255, 136, 68, 0.55)",
      "rgba(255, 255, 136, 0.45)",
      "rgba(136, 255, 255, 0.45)",
    ],
    []
  );

  const sizes = useMemo(
    () => [
      "clamp(150px, 16vw, 210px)",
      "clamp(160px, 17vw, 220px)",
      "clamp(150px, 16vw, 210px)",
      "clamp(145px, 15vw, 205px)",
    ],
    []
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const wraps = wrapRefs.current.filter(Boolean) as HTMLDivElement[];

    const resetTexts = () => {
      numberRefs.current.forEach((el) => {
        if (el) el.textContent = "0";
      });
      labelRefs.current.forEach((el) => {
        if (el) el.textContent = "";
      });
    };

    const setFinalTexts = () => {
      items.forEach((it, i) => {
        const n = numberRefs.current[i];
        const l = labelRefs.current[i];
        if (n) n.textContent = String(it.value);
        if (l) l.textContent = it.label;
      });
    };

    if (prefersReduced) {
      gsap.set(wraps, { opacity: 1, x: 0, y: 0, scale: 1 });
      setFinalTexts();
      return;
    }

    const playCountersAndTyping = () => {
      items.forEach((it, i) => {
        const numberEl = numberRefs.current[i];
        const labelEl = labelRefs.current[i];
        if (!numberEl || !labelEl) return;

        gsap.killTweensOf(numberEl);
        const counter = { v: 0 };

        gsap.to(counter, {
          v: it.value,
          duration: Math.min(2.4, 1 + it.value / 260),
          ease: "expo.out",
          onUpdate: () => {
            numberEl.textContent = String(Math.round(counter.v));
          },
        });

        gsap.killTweensOf(labelEl);
        const typer = { p: 0 };
        labelEl.textContent = "";

        gsap.to(typer, {
          p: it.label.length,
          duration: Math.min(1.6, 0.65 + it.label.length * 0.03),
          ease: "none",
          delay: 0.18,
          onUpdate: () => {
            const len = Math.floor(typer.p);
            labelEl.textContent = it.label.slice(0, len);
          },
        });
      });
    };

    const riseDuration = 2.2;
    const riseStagger = 0.18;
    const fromY = window.innerHeight * 1.05; // از پایین واقعی
    const fromXList = [240, 110, -110, -240];

    gsap.set(wraps, { opacity: 0, y: fromY, scale: 0.88 });
    wraps.forEach((w, i) => gsap.set(w, { x: fromXList[i % fromXList.length] }));

    resetTexts();

    const tl = gsap.timeline({ paused: true });

    tl.to(wraps, {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration: riseDuration,
      ease: "power3.out",
      stagger: riseStagger,
    });

    const wiggles: gsap.core.Tween[] = [];

    const startWiggle = () => {
      wraps.forEach((w, i) => {
        const b = w.querySelector<HTMLElement>(".statsB__bubble");
        if (!b) return;

        gsap.set(b, { x: 0 });

        const amp = 6 + (i % 4) * 2; // 6,8,10,12
        const t = gsap.to(b, {
          x: amp,
          duration: 0.32,
          ease: "sine.inOut",
          yoyo: true,
          repeat: Math.ceil(riseDuration / 0.32),
        });

        wiggles.push(t);
      });
    };

    const stopWiggle = () => {
      wiggles.forEach((t) => t.kill());
      wiggles.length = 0;

      wraps.forEach((w) => {
        const b = w.querySelector<HTMLElement>(".statsB__bubble");
        if (b) gsap.set(b, { x: 0 });
      });
    };

    tl.eventCallback("onComplete", () => {
      stopWiggle();
    });

    const st = ScrollTrigger.create({
      trigger: root,
      start: "top 80%",
      end: "bottom 25%",
      onEnter: () => {
        resetTexts();
        startWiggle();
        tl.restart(true);
        playCountersAndTyping();
      },
      onLeaveBack: () => {
        stopWiggle();
        tl.reverse();
        resetTexts();
      },
    });

    return () => {
      st.kill();
      tl.kill();
      stopWiggle();
      ScrollTrigger.refresh();
    };
  }, [items, prefersReduced]);

  return (
    <div className="statsB" ref={rootRef}>
      <div className="statsB__row">
        {items.map((it, idx) => (
          <div
            key={`${it.label}-${idx}`}
            className="statsB__bubbleWrap"
            ref={(el) => {
              wrapRefs.current[idx] = el;
            }}
          >
            <div
              className="statsB__bubble"
              style={{
                "--bColor": palette[idx % palette.length],
                "--bSize": sizes[idx % sizes.length],
              } as React.CSSProperties}
            >
              <span className="statsB__bubbleInner" aria-hidden="true" />

              <div className="statsB__content">
                <div className="statsB__icon">
                  <Icon name={it.icon} />
                </div>

                <div
                  className="statsB__number"
                  ref={(el) => {
                    numberRefs.current[idx] = el;
                  }}
                >
                  0
                </div>

                <div
                  className="statsB__label"
                  ref={(el) => {
                    labelRefs.current[idx] = el;
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}