import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./ImageCarousel.css";

type SlideItem = {
  place: string;
  title: string;
  title2: string;
  description: string;
  image: string;
};

type Direction = "next" | "prev";

type Props = {
  showTopNav?: boolean;
};

// Original, non-client content for the animated hero.
const data: SlideItem[] = [
  {
    "place": "EPC DEMO",
    "title": "ENGINEERING",
    "title2": "DESIGN",
    "description": "A fictional showcase of industrial engineering and interface design.",
    "image": "/images/demo/industrial-01.jpg"
  },
  {
    "place": "SERVICES",
    "title": "PROJECT",
    "title2": "PLANNING",
    "description": "Explore example service categories and interactive cards.",
    "image": "/images/demo/industrial-02.jpg"
  },
  {
    "place": "WORKFLOW",
    "title": "QUALITY",
    "title2": "ASSURANCE",
    "description": "Demonstration of responsive layouts and animated content.",
    "image": "/images/demo/industrial-03.jpg"
  },
  {
    "place": "PORTFOLIO",
    "title": "INDUSTRIAL",
    "title2": "PROJECTS",
    "description": "Example completed and ongoing project records.",
    "image": "/images/demo/industrial-04.jpg"
  },
  {
    "place": "GALLERY",
    "title": "VISUAL",
    "title2": "SHOWCASE",
    "description": "Original illustrative artwork replaces all client imagery.",
    "image": "/images/demo/industrial-05.jpg"
  },
  {
    "place": "INTERACTION",
    "title": "CONTACT",
    "title2": "FORMS",
    "description": "Local-only sample forms, with no external submission.",
    "image": "/images/demo/industrial-06.jpg"
  }
];

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export default function ImageCarousel({ showTopNav = false }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const bootTimeoutRef = useRef<number | null>(null);
  const autoTimeoutRef = useRef<number | null>(null);
  const resizeTimeoutRef = useRef<number | null>(null);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const controlsRef = useRef<{
    next: () => void;
    prev: () => void;
    setHoverPaused: (value: boolean) => void;
    setFocusPaused: (value: boolean) => void;
  }>({
    next: () => {},
    prev: () => {},
    setHoverPaused: () => {},
    setFocusPaused: () => {},
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let initialized = false;

    let autoProgressTween: gsap.core.Tween | null = null;
    let autoExitTween: gsap.core.Tween | null = null;

    const AUTO_PROGRESS_SEC = 2;
    const AUTO_EXIT_DELAY_SEC = 0.3;
    const AUTO_EXIT_SEC = 0.8;

    // Scope selectors and animation cleanup to this carousel instance.
    const ctx = gsap.context(() => {
      const getCard = (index: number) => `#card${index}`;
      const getCardContent = (index: number) => `#card-content-${index}`;
      const getSliderItem = (index: number) => `#slide-item-${index}`;

      const q = (selector: string) => root.querySelector<HTMLElement>(selector) ?? null;

      const setText = (selector: string, value: string) => {
        const el = q(selector);
        if (el) el.textContent = value;
      };

      const order = range(data.length);
      let detailsEven = true;

      let offsetTop = 200;
      let offsetLeft = 700;
      const cardWidth = 200;
      const cardHeight = 300;
      const gap = 40;
      const numberSize = 50;
      const ease = "sine.inOut";

      let isStepping = false;
      const pendingSteps: Direction[] = [];

      let hoverPaused = false;
      let focusPaused = false;
      let hiddenPaused = typeof document !== "undefined" ? document.hidden : false;

      const isAutoplayPaused = () => hoverPaused || focusPaused || hiddenPaused;

      const fillDetails = (detailsSelector: "#details-even" | "#details-odd", item: SlideItem) => {
        setText(`${detailsSelector} .place-box .text`, item.place);
        setText(`${detailsSelector} .title-1`, item.title);
        setText(`${detailsSelector} .title-2`, item.title2);
        setText(`${detailsSelector} .desc`, item.description);
      };

      const resetInactiveDetails = (detailsSelector: string) => {
        gsap.set(detailsSelector, { opacity: 0 });
        gsap.set(`${detailsSelector} .text`, { y: 100 });
        gsap.set(`${detailsSelector} .title-1`, { y: 100 });
        gsap.set(`${detailsSelector} .title-2`, { y: 100 });
        gsap.set(`${detailsSelector} .desc`, { y: 50 });
        gsap.set(`${detailsSelector} .cta`, { y: 60 });
      };

      const stopAutoplayCycle = () => {
        autoProgressTween?.kill();
        autoExitTween?.kill();
        autoProgressTween = null;
        autoExitTween = null;

        if (autoTimeoutRef.current) {
          window.clearTimeout(autoTimeoutRef.current);
          autoTimeoutRef.current = null;
        }

        gsap.set(".indicator", { x: -window.innerWidth });
      };

      const startAutoplayCycle = () => {
        if (cancelled || !initialized || isAutoplayPaused()) return;

        stopAutoplayCycle();
        gsap.set(".indicator", { x: -window.innerWidth });

        autoProgressTween = gsap.to(".indicator", {
          x: 0,
          duration: AUTO_PROGRESS_SEC,
          ease: "none",
          onComplete: () => {
            if (cancelled || isAutoplayPaused()) return;

            autoExitTween = gsap.to(".indicator", {
              x: window.innerWidth,
              duration: AUTO_EXIT_SEC,
              delay: AUTO_EXIT_DELAY_SEC,
              ease,
            });

            const totalDelayMs = (AUTO_EXIT_DELAY_SEC + AUTO_EXIT_SEC) * 1000;

            autoTimeoutRef.current = window.setTimeout(() => {
              if (cancelled || isAutoplayPaused()) return;

              gsap.set(".indicator", { x: -window.innerWidth });
              enqueueStep("next");
              startAutoplayCycle();
            }, totalDelayMs);
          },
        });
      };

      const refreshAutoplay = () => {
        if (isAutoplayPaused()) {
          stopAutoplayCycle();
          return;
        }
        startAutoplayCycle();
      };

      const computeLayout = () => {
        const { innerHeight: height, innerWidth: width } = window;
        offsetTop = height - 430;
        // On compact screens the active slide uses the full viewport; keep previews off-canvas.
        offsetLeft = width < 1100 ? width + 24 : width - 830;
        return { width, height };
      };

      const applyStaticLayout = () => {
        const { width, height } = computeLayout();
        const [active, ...rest] = order;

        const detailsActive = detailsEven ? "#details-even" : "#details-odd";
        const detailsInactive = detailsEven ? "#details-odd" : "#details-even";

        fillDetails(detailsActive as "#details-even" | "#details-odd", data[active]);

        gsap.set("#pagination", {
          top: offsetTop + 330,
          left: offsetLeft,
          y: 0,
          opacity: 1,
          zIndex: 60,
        });

        gsap.set("nav", { y: 0, opacity: 1 });

        gsap.set(getCard(active), {
          x: 0,
          y: 0,
          width,
          height,
          borderRadius: 0,
          zIndex: 20,
          scale: 1,
        });

        gsap.set(getCardContent(active), {
          x: 0,
          y: 0,
          opacity: 0,
          zIndex: 40,
        });

        rest.forEach((i, index) => {
          const x = offsetLeft + index * (cardWidth + gap);

          gsap.set(getCard(i), {
            x,
            y: offsetTop,
            width: cardWidth,
            height: cardHeight,
            zIndex: 30,
            borderRadius: 10,
            scale: 1,
          });

          gsap.set(getCardContent(i), {
            x,
            y: offsetTop + cardHeight - 100,
            zIndex: 40,
            opacity: 1,
          });
        });

        order.forEach((i, index) => {
          gsap.set(getSliderItem(i), { x: index * numberSize });
        });

        gsap.set(".progress-sub-foreground", {
          width: 500 * (1 / order.length) * (active + 1),
        });

        gsap.set(detailsActive, { opacity: 1, zIndex: 22, x: 0 });
        gsap.set(detailsInactive, { opacity: 0, zIndex: 12, x: 0 });

        resetInactiveDetails(detailsInactive);

        gsap.set(".cover", { x: width + 400 });
        gsap.set(".indicator", { x: -window.innerWidth });
      };

      const init = () => {
        const [active, ...rest] = order;
        const detailsActive = detailsEven ? "#details-even" : "#details-odd";
        const detailsInactive = detailsEven ? "#details-odd" : "#details-even";
        const { width, height } = computeLayout();

        fillDetails("#details-even", data[active]);
        fillDetails("#details-odd", data[active]);

        gsap.set("#pagination", {
          top: offsetTop + 330,
          left: offsetLeft,
          y: 200,
          opacity: 0,
          zIndex: 60,
        });

        gsap.set("nav", { y: -200, opacity: 0 });

        gsap.set(getCard(active), {
          x: 0,
          y: 0,
          width,
          height,
          borderRadius: 0,
          zIndex: 20,
        });

        gsap.set(getCardContent(active), {
          x: 0,
          y: 0,
          opacity: 0,
          zIndex: 40,
        });

        gsap.set(detailsActive, { opacity: 0, zIndex: 22, x: -200 });
        gsap.set(detailsInactive, { opacity: 0, zIndex: 12, x: 0 });
        resetInactiveDetails(detailsInactive);

        gsap.set(".progress-sub-foreground", {
          width: 500 * (1 / order.length) * (active + 1),
        });

        rest.forEach((i, index) => {
          gsap.set(getCard(i), {
            x: offsetLeft + 400 + index * (cardWidth + gap),
            y: offsetTop,
            width: cardWidth,
            height: cardHeight,
            zIndex: 30,
            borderRadius: 10,
            scale: 1,
          });

          gsap.set(getCardContent(i), {
            x: offsetLeft + 400 + index * (cardWidth + gap),
            y: offsetTop + cardHeight - 100,
            zIndex: 40,
            opacity: 1,
          });

          gsap.set(getSliderItem(i), { x: (index + 1) * numberSize });
        });

        gsap.set(getSliderItem(active), { x: 0 });
        gsap.set(".indicator", { x: -window.innerWidth });

        const startDelay = 0.6;

        gsap.to(".cover", {
          x: width + 400,
          delay: 0.5,
          ease,
          onComplete: () => {
            if (cancelled) return;
            bootTimeoutRef.current = window.setTimeout(() => {
              initialized = true;
              refreshAutoplay();
            }, 400);
          },
        });

        rest.forEach((i, index) => {
          gsap.to(getCard(i), {
            x: offsetLeft + index * (cardWidth + gap),
            zIndex: 30,
            ease,
            delay: startDelay + 0.05 * index,
          });

          gsap.to(getCardContent(i), {
            x: offsetLeft + index * (cardWidth + gap),
            zIndex: 40,
            ease,
            delay: startDelay + 0.05 * index,
          });
        });

        gsap.to("#pagination", { y: 0, opacity: 1, ease, delay: startDelay });
        gsap.to("nav", { y: 0, opacity: 1, ease, delay: startDelay });
        gsap.to(detailsActive, { opacity: 1, x: 0, ease, delay: startDelay });

        initialized = true;
      };

      const drainQueue = async () => {
        if (cancelled || isStepping) return;

        const nextAction = pendingSteps.shift();
        if (!nextAction) return;

        if (nextAction === "next") {
          await stepNext();
        } else {
          await stepPrev();
        }
      };

      const enqueueStep = (dir: Direction) => {
        if (cancelled) return;
        pendingSteps.push(dir);
        void drainQueue();
      };

      const requestStep = (dir: Direction) => {
        enqueueStep(dir);
        refreshAutoplay();
      };

      const stepNext = () =>
        new Promise<void>((resolve) => {
          if (cancelled || isStepping) {
            resolve();
            return;
          }

          isStepping = true;

          order.push(order.shift() as number);
          detailsEven = !detailsEven;

          const detailsActive = detailsEven ? "#details-even" : "#details-odd";
          const detailsInactive = detailsEven ? "#details-odd" : "#details-even";

          fillDetails(detailsActive as "#details-even" | "#details-odd", data[order[0]]);

          gsap.set(detailsActive, { zIndex: 22, x: 0 });
          gsap.to(detailsActive, { opacity: 1, delay: 0.4, ease });

          gsap.to(`${detailsActive} .text`, { y: 0, delay: 0.1, duration: 0.7, ease });
          gsap.to(`${detailsActive} .title-1`, { y: 0, delay: 0.15, duration: 0.7, ease });
          gsap.to(`${detailsActive} .title-2`, { y: 0, delay: 0.15, duration: 0.7, ease });
          gsap.to(`${detailsActive} .desc`, { y: 0, delay: 0.3, duration: 0.4, ease });

          gsap.to(`${detailsActive} .cta`, {
            y: 0,
            delay: 0.35,
            duration: 0.4,
            ease,
            onComplete: () => resolve(),
          });

          gsap.set(detailsInactive, { zIndex: 12 });

          const [active, ...rest] = order;
          const prevThumbLast = rest[rest.length - 1];

          gsap.set(getCard(prevThumbLast), { zIndex: 10 });
          gsap.set(getCard(active), { zIndex: 20 });
          gsap.to(getCard(prevThumbLast), { scale: 1.5, ease });

          gsap.to(getCardContent(active), {
            y: offsetTop + cardHeight - 10,
            opacity: 0,
            duration: 0.3,
            ease,
          });

          gsap.to(getSliderItem(active), { x: 0, ease });
          gsap.to(getSliderItem(prevThumbLast), { x: -numberSize, ease });

          gsap.to(".progress-sub-foreground", {
            width: 500 * (1 / order.length) * (active + 1),
            ease,
          });

          gsap.to(getCard(active), {
            x: 0,
            y: 0,
            width: window.innerWidth,
            height: window.innerHeight,
            borderRadius: 0,
            ease,
            onComplete: () => {
              const xNew = offsetLeft + (rest.length - 1) * (cardWidth + gap);

              gsap.set(getCard(prevThumbLast), {
                x: xNew,
                y: offsetTop,
                width: cardWidth,
                height: cardHeight,
                zIndex: 30,
                borderRadius: 10,
                scale: 1,
              });

              gsap.set(getCardContent(prevThumbLast), {
                x: xNew,
                y: offsetTop + cardHeight - 100,
                opacity: 1,
                zIndex: 40,
              });

              gsap.set(getSliderItem(prevThumbLast), { x: rest.length * numberSize });

              resetInactiveDetails(detailsInactive);

              isStepping = false;
              void drainQueue();
            },
          });

          rest.forEach((i, index) => {
            if (i === prevThumbLast) return;

            const xNew = offsetLeft + index * (cardWidth + gap);

            gsap.set(getCard(i), { zIndex: 30 });
            gsap.to(getCard(i), {
              x: xNew,
              y: offsetTop,
              width: cardWidth,
              height: cardHeight,
              ease,
              delay: 0.1 * (index + 1),
            });

            gsap.to(getCardContent(i), {
              x: xNew,
              y: offsetTop + cardHeight - 100,
              opacity: 1,
              zIndex: 40,
              ease,
              delay: 0.1 * (index + 1),
            });

            gsap.to(getSliderItem(i), { x: (index + 1) * numberSize, ease });
          });
        });

      const stepPrev = () =>
        new Promise<void>((resolve) => {
          if (cancelled || isStepping) {
            resolve();
            return;
          }

          isStepping = true;

          order.unshift(order.pop() as number);
          detailsEven = !detailsEven;

          const detailsActive = detailsEven ? "#details-even" : "#details-odd";
          const detailsInactive = detailsEven ? "#details-odd" : "#details-even";

          fillDetails(detailsActive as "#details-even" | "#details-odd", data[order[0]]);

          gsap.set(detailsActive, { zIndex: 22, x: 0 });
          gsap.to(detailsActive, { opacity: 1, delay: 0.4, ease });

          gsap.to(`${detailsActive} .text`, { y: 0, delay: 0.1, duration: 0.7, ease });
          gsap.to(`${detailsActive} .title-1`, { y: 0, delay: 0.15, duration: 0.7, ease });
          gsap.to(`${detailsActive} .title-2`, { y: 0, delay: 0.15, duration: 0.7, ease });
          gsap.to(`${detailsActive} .desc`, { y: 0, delay: 0.3, duration: 0.4, ease });

          gsap.to(`${detailsActive} .cta`, {
            y: 0,
            delay: 0.35,
            duration: 0.4,
            ease,
            onComplete: () => resolve(),
          });

          gsap.set(detailsInactive, { zIndex: 12 });

          const [active, ...rest] = order;
          const oldActive = rest[0];

          gsap.set(getCard(active), { zIndex: 20 });
          gsap.set(getCard(oldActive), { zIndex: 25 });

          gsap.to(getCardContent(active), {
            y: offsetTop + cardHeight - 10,
            opacity: 0,
            duration: 0.3,
            ease,
          });

          gsap.to(getSliderItem(active), { x: 0, ease });

          rest.forEach((i, index) => {
            gsap.to(getSliderItem(i), { x: (index + 1) * numberSize, ease });
          });

          gsap.to(".progress-sub-foreground", {
            width: 500 * (1 / order.length) * (active + 1),
            ease,
          });

          gsap.to(getCard(active), {
            x: 0,
            y: 0,
            width: window.innerWidth,
            height: window.innerHeight,
            borderRadius: 0,
            ease,
            onComplete: () => {
              resetInactiveDetails(detailsInactive);
              isStepping = false;
              void drainQueue();
            },
          });

          gsap.to(getCard(oldActive), {
            x: offsetLeft,
            y: offsetTop,
            width: cardWidth,
            height: cardHeight,
            borderRadius: 10,
            ease,
          });

          gsap.to(getCardContent(oldActive), {
            x: offsetLeft,
            y: offsetTop + cardHeight - 100,
            opacity: 1,
            zIndex: 40,
            ease,
            delay: 0.05,
          });

          rest.forEach((i, index) => {
            if (i === oldActive) return;

            const xNew = offsetLeft + index * (cardWidth + gap);

            gsap.set(getCard(i), { zIndex: 30 });
            gsap.to(getCard(i), {
              x: xNew,
              y: offsetTop,
              width: cardWidth,
              height: cardHeight,
              ease,
              delay: 0.08 * (index + 1),
            });

            gsap.to(getCardContent(i), {
              x: xNew,
              y: offsetTop + cardHeight - 100,
              opacity: 1,
              zIndex: 40,
              ease,
              delay: 0.08 * (index + 1),
            });
          });
        });

      controlsRef.current = {
        next: () => requestStep("next"),
        prev: () => requestStep("prev"),
        setHoverPaused: (value: boolean) => {
          hoverPaused = value;
          refreshAutoplay();
        },
        setFocusPaused: (value: boolean) => {
          focusPaused = value;
          refreshAutoplay();
        },
      };

      const loadImage = (src: string) =>
        new Promise<HTMLImageElement>((resolve) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => resolve(img);
          img.src = src;
        });

      const loadImages = async () => {
        await Promise.all(data.map((item) => loadImage(item.image)));
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if (cancelled) return;

        const target = e.target as HTMLElement | null;
        const isTyping =
          !!target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable);

        if (isTyping) return;

        if (e.key === "ArrowRight") {
          e.preventDefault();
          controlsRef.current.next();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          controlsRef.current.prev();
        }
      };

      const handleVisibilityChange = () => {
        hiddenPaused = document.hidden;
        refreshAutoplay();
      };

      const handleResize = () => {
        if (resizeTimeoutRef.current) window.clearTimeout(resizeTimeoutRef.current);

        resizeTimeoutRef.current = window.setTimeout(() => {
          if (cancelled) return;

          if (isStepping) {
            handleResize();
            return;
          }

          applyStaticLayout();
          refreshAutoplay();
        }, 120);
      };

      const start = async () => {
        await loadImages();
        if (cancelled) return;
        init();

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleResize);
        document.addEventListener("visibilitychange", handleVisibilityChange);
      };

      void start();

      // cleanup صحیح
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("resize", handleResize);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      };
    }, root);

    return () => {
      cancelled = true;

      if (bootTimeoutRef.current) window.clearTimeout(bootTimeoutRef.current);
      if (autoTimeoutRef.current) window.clearTimeout(autoTimeoutRef.current);
      if (resizeTimeoutRef.current) window.clearTimeout(resizeTimeoutRef.current);

      controlsRef.current = {
        next: () => {},
        prev: () => {},
        setHoverPaused: () => {},
        setFocusPaused: () => {},
      };

      ctx.revert();
    };
  }, []);

  const first = data[0];

  return (
    <div
      ref={rootRef}
      className="travelSlider"
      dir="ltr"
      onTouchStart={(e) => {
        const t = e.touches[0];
        touchStartRef.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        const start = touchStartRef.current;
        touchStartRef.current = null;

        if (!start) return;

        const t = e.changedTouches[0];
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;

        if (Math.abs(dx) < 40) return;
        if (Math.abs(dx) < Math.abs(dy)) return;

        if (dx < 0) controlsRef.current.next();
        else controlsRef.current.prev();
      }}
    >
      <div className="indicator" />

      {showTopNav && (
        <nav>
          <div>
            <div className="svg-container">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                />
              </svg>
            </div>
            <div>Engineering Demo</div>
          </div>

          <div>
            <div className="active">Home</div>
            <div>Services</div>
            <div>Projects</div>
            <div>Gallery</div>
            <div>FAQ</div>
            <div>Contact</div>

            <div className="svg-container">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>

            <div className="svg-container">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
                />
              </svg>
            </div>
          </div>
        </nav>
      )}

      <div id="demo">
        {data.map((item, index) => (
          <div key={`card-${index}`} className="card" id={`card${index}`} style={{ backgroundImage: `url(${item.image})` }} />
        ))}

        {data.map((item, index) => (
          <div key={`content-${index}`} className="card-content" id={`card-content-${index}`}>
            <div className="content-start" />
            <div className="content-place">{item.place}</div>
            <div className="content-title-1">{item.title}</div>
            <div className="content-title-2">{item.title2}</div>
          </div>
        ))}
      </div>

      <div className="details" id="details-even">
        <div className="place-box">
          <div className="text">{first.place}</div>
        </div>

        <div className="title-box-1">
          <div className="title-1">{first.title}</div>
        </div>

        <div className="title-box-2">
          <div className="title-2">{first.title2}</div>
        </div>

        <div className="desc">{first.description}</div>

        
      </div>

      <div className="details" id="details-odd">
        <div className="place-box">
          <div className="text">{first.place}</div>
        </div>

        <div className="title-box-1">
          <div className="title-1">{first.title}</div>
        </div>

        <div className="title-box-2">
          <div className="title-2">{first.title2}</div>
        </div>

        <div className="desc">{first.description}</div>

        
      </div>

      <div className="pagination" id="pagination">
        <div
          className="arrow arrow-left"
          role="button"
          tabIndex={0}
          aria-label="Previous slide"
          onClick={() => controlsRef.current.prev()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              controlsRef.current.prev();
            }
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </div>

        <div
          className="arrow arrow-right"
          role="button"
          tabIndex={0}
          aria-label="Next slide"
          onClick={() => controlsRef.current.next()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              controlsRef.current.next();
            }
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </div>

        <div className="progress-sub-container">
          <div className="progress-sub-background">
            <div className="progress-sub-foreground" />
          </div>
        </div>

        <div className="slide-numbers" id="slide-numbers">
          {data.map((_, index) => (
            <div key={`slide-item-${index}`} className="item" id={`slide-item-${index}`}>
              {index + 1}
            </div>
          ))}
        </div>
      </div>

      <div className="cover" />
    </div>
  );
}