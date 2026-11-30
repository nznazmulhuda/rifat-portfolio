"use client";
import { useEffect, useRef, useState } from "react";

/** Keep the panel mounted through its exit, then remove it from layout and a11y. */
export function AnimatedPanel({
  open,
  id,
  children,
}: {
  open: boolean;
  id: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [initialOpen] = useState(open);
  useEffect(() => {
    const element = ref.current;
    if (!element || (!open && element.hidden)) return;
    const start = element.hidden ? 0 : element.getBoundingClientRect().height;
    const opacity = element.hidden
      ? 0
      : Number(getComputedStyle(element).opacity);
    element.hidden = false;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.hidden = !open;
      element.style.removeProperty("height");
      element.style.removeProperty("opacity");
      return;
    }
    const animation = element.animate(
      [
        { height: `${start}px`, opacity },
        {
          height: `${open ? element.scrollHeight : 0}px`,
          opacity: open ? 1 : 0,
        },
      ],
      {
        duration: open ? 440 : 320,
        easing: "cubic-bezier(.22,1,.36,1)",
        fill: "both",
      },
    );
    animation.finished
      .then(() => {
        element.hidden = !open;
        animation.cancel();
        element.style.removeProperty("height");
        element.style.removeProperty("opacity");
      })
      .catch(() => {});
    return () => {
      if (animation.playState === "running") {
        animation.commitStyles();
        animation.cancel();
      }
    };
  }, [open]);
  return (
    <div
      ref={ref}
      id={id}
      className="accordion-panel"
      hidden={!initialOpen}
      aria-hidden={!open}
      inert={!open}
    >
      {children}
    </div>
  );
}
