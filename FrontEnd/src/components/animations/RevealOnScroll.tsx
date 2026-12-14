import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: React.ReactNode;
  y?: number;
  duration?: number;
  delay?: number;
  className?: string;
};

export default function RevealOnScroll({
  children,
  y = 24,
  duration = 0.6,
  delay = 0,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { opacity: 0, y });

    const inTl = gsap.timeline({ paused: true });
    inTl.to(el, { opacity: 1, y: 0, duration, delay, ease: "power2.out" });

    const out = () => {
      gsap.to(el, { opacity: 0, y, duration: 0.35, ease: "power2.in" });
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 80%",
      end: "bottom 20%",
      onEnter: () => inTl.play(0),
      onEnterBack: () => inTl.play(0),
      onLeaveBack: out,
    });

    return () => {
      st.kill();
      inTl.kill();
    };
  }, [y, duration, delay]);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}