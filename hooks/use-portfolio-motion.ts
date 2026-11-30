"use client";
import { useEffect } from "react";

/** Progressive enhancement: all content stays visible without JavaScript. */
export function usePortfolioMotion() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
    let dispose = () => {};
    const setup = () => {
      dispose();
      if (preference.matches) return;
      const revealed = new Set<HTMLElement>();
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            const element = target as HTMLElement;
            element.dataset.reveal = "visible";
            observer.unobserve(element);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
      );
      const selector =
        "main .section-badge, main h2, .section-heading>p, .stats-grid>div, .project-card, .service-list, .section-intro, .process-grid>article, .portrait-wrap, .personal-about-copy, .studio-principles, .why-grid>article, .timeline-item, .tech-grid>article, .personal-contact>div, .footer-top, .footer-wordmark, .footer-bottom";
      const discover = () => {
        document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
          if (revealed.has(element)) return;
          revealed.add(element);
          const siblings = [...(element.parentElement?.children || [])];
          const stagger = element.matches(
            ".project-card,.process-grid>article,.why-grid>article,.tech-grid>article,.stats-grid>div",
          )
            ? (siblings.indexOf(element) % 5) * 55
            : 0;
          element.style.setProperty("--reveal-delay", `${stagger}ms`);
          element.dataset.reveal = "pending";
          observer.observe(element);
        });
      };
      discover();
      const mutations = new MutationObserver((records) => {
        if (
          records.some((record) =>
            [...record.addedNodes].some((node) => node.nodeType === 1),
          )
        )
          discover();
      });
      mutations.observe(document.querySelector("main")!, {
        childList: true,
        subtree: true,
      });
      const hero = document.querySelector<HTMLElement>(".hero");
      let frame = 0,
        scrollFrame = 0;
      let active: HTMLElement | null = null;
      const interactive =
        ".project-media,.portrait-wrap,.why-grid article,.tech-grid article,.roll-button,.social-links a";
      const reset = (element: HTMLElement | null) => {
        if (!element) return;
        [
          "--tilt-x",
          "--tilt-y",
          "--magnet-x",
          "--magnet-y",
          "--spot-x",
          "--spot-y",
        ].forEach((p) => element.style.removeProperty(p));
      };
      const pointerMove = (event: PointerEvent) => {
        if (!finePointer.matches || event.pointerType === "touch") return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          if (hero) {
            const rect = hero.getBoundingClientRect();
            if (rect.bottom > 0 && event.clientY < rect.bottom) {
              hero.style.setProperty(
                "--pointer-x",
                `${(event.clientX / innerWidth - 0.5) * 24}px`,
              );
              hero.style.setProperty(
                "--pointer-y",
                `${(event.clientY / rect.height - 0.5) * 18}px`,
              );
            }
          }
          const element = (event.target as Element).closest<HTMLElement>(
            interactive,
          );
          if (element !== active) {
            reset(active);
            active = element;
          }
          if (!element) return;
          const rect = element.getBoundingClientRect();
          const x = Math.max(
            -0.5,
            Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5),
          );
          const y = Math.max(
            -0.5,
            Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5),
          );
          element.style.setProperty("--spot-x", `${(x + 0.5) * 100}%`);
          element.style.setProperty("--spot-y", `${(y + 0.5) * 100}%`);
          if (element.matches(".roll-button,.social-links a")) {
            element.style.setProperty("--magnet-x", `${x * 7}px`);
            element.style.setProperty("--magnet-y", `${y * 7}px`);
          } else {
            element.style.setProperty("--tilt-x", `${-y * 5}deg`);
            element.style.setProperty("--tilt-y", `${x * 5}deg`);
          }
        });
      };
      const pointerLeave = () => {
        cancelAnimationFrame(frame);
        reset(active);
        active = null;
        hero?.style.removeProperty("--pointer-x");
        hero?.style.removeProperty("--pointer-y");
      };
      const scroll = () => {
        cancelAnimationFrame(scrollFrame);
        scrollFrame = requestAnimationFrame(() => {
          const max = document.documentElement.scrollHeight - innerHeight;
          document.documentElement.style.setProperty(
            "--scroll-progress",
            String(max > 0 ? scrollY / max : 0),
          );
        });
      };
      document.addEventListener("pointermove", pointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", pointerLeave);
      window.addEventListener("blur", pointerLeave);
      window.addEventListener("scroll", scroll, { passive: true });
      scroll();
      dispose = () => {
        observer.disconnect();
        mutations.disconnect();
        cancelAnimationFrame(frame);
        cancelAnimationFrame(scrollFrame);
        document.removeEventListener("pointermove", pointerMove);
        document.documentElement.removeEventListener(
          "pointerleave",
          pointerLeave,
        );
        window.removeEventListener("blur", pointerLeave);
        window.removeEventListener("scroll", scroll);
        pointerLeave();
        revealed.forEach((el) => {
          delete el.dataset.reveal;
          el.style.removeProperty("--reveal-delay");
        });
        document.documentElement.style.removeProperty("--scroll-progress");
      };
    };
    setup();
    preference.addEventListener("change", setup);
    return () => {
      preference.removeEventListener("change", setup);
      dispose();
    };
  }, []);
}
