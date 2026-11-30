"use client";
import { useEffect, useRef } from "react";
export function StatCounter({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        if (preference.matches) return;
        const match = value.match(/\d+/);
        if (!match) return;
        const total = Number(match[0]);
        let start = 0;
        const tick = (now: number) => {
          if (preference.matches) {
            element.textContent = value;
            return;
          }
          if (!start) start = now;
          const p = Math.min((now - start) / 1250, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          element.textContent = value.replace(
            /\d+/,
            String(Math.round(total * eased)),
          );
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <strong ref={ref}>{value}</strong>;
}
