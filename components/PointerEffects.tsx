"use client";
import { useEffect, useRef } from "react";
export default function PointerEffects() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia(
      "(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)",
    );
    let cleanup = () => {};
    function setup() {
      cleanup();
      if (!media.matches) return;
      const cursor = ring.current!,
        hero = document.querySelector<HTMLElement>(".hp-hero"),
        beam = document.querySelector<HTMLElement>(".hp-depth-beam"),
        glow = document.querySelector<HTMLElement>(".hp-depth-glow");
      if (!hero || !beam || !glow) return;
      let target = { x: 0, y: 0 },
        pos = { x: 0, y: 0 },
        seen = false,
        inside = false,
        frame = 0,
        visible = true;
      const move = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        target = { x: e.clientX, y: e.clientY };
        if (!seen) {
          pos = { ...target };
          seen = true;
        }
        cursor.dataset.visible = "true";
        document.documentElement.classList.add('custom-pointer-on');
        cursor.style.left = `${target.x}px`;
        cursor.style.top = `${target.y}px`;
        cursor.dataset.hover = String(
          !!(e.target as HTMLElement).closest(
            "a,button,summary,input,textarea",
          ),
        );
        const r = hero.getBoundingClientRect();
        inside = e.clientY >= r.top && e.clientY < r.bottom;
        hero.dataset.pointer = String(inside);
      };
      const hide = () => {
        cursor.dataset.visible = "false";
        document.documentElement.classList.remove('custom-pointer-on');
        hero.dataset.pointer = "false";
        seen = false;
      };
      const tick = (t: number) => {
        pos.x += (target.x - pos.x) * 0.18;
        pos.y += (target.y - pos.y) * 0.18;
        if (visible) {
          const r = hero.getBoundingClientRect(),
            x = inside ? (target.x - r.left) / r.width - 0.5 : 0,
            y = inside ? (target.y - r.top) / r.height - 0.5 : 0,
            drift = t * 0.00009;
          beam.style.transform = `translate3d(${Math.cos(drift) * 30 - x * 46}px,${Math.sin(drift) * 30 - y * 30}px,0)`;
          glow.style.transform = `translate3d(${x * 26}px,${y * 16}px,0)`;
          hero.style.setProperty("--light-x", `${pos.x - r.left}px`);
          hero.style.setProperty("--light-y", `${pos.y - r.top}px`);
        }
        frame = requestAnimationFrame(tick);
      };
      const observer = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
      });
      observer.observe(hero);
      const visibility = () => {
        cancelAnimationFrame(frame);
        if (!document.hidden) frame = requestAnimationFrame(tick);
        else hide();
      };
      document.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", hide);
      document.addEventListener("visibilitychange", visibility);
      window.addEventListener("blur", hide);
      frame = requestAnimationFrame(tick);
      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerleave", hide);
        document.removeEventListener("visibilitychange", visibility);
        window.removeEventListener("blur", hide);
        hide();
        beam.style.transform = "";
        glow.style.transform = "";
      };
    }
    setup();
    media.addEventListener("change", setup);
    return () => {
      cleanup();
      media.removeEventListener("change", setup);
    };
  }, []);
  return (
    <div ref={ring} className="hp-cursor" aria-hidden="true">
      <svg className="hp-cursor-bat" viewBox="0 170 338 180">
        <image href="/media/bat-emblem.png" width="338" height="600" />
      </svg>
    </div>
  );
}
