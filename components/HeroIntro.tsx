"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import "./intro.css";

type Phase = "idle" | "flight" | "exit";
const bats = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  return { "--dx": `${(Math.cos(angle) * (70 + i % 3 * 14)).toFixed(3)}vw`, "--dy": `${(Math.sin(angle) * 80).toFixed(3)}vh`, "--delay": `${i % 5 * 45}ms`, "--tilt": `${(Math.sin(angle) * 35).toFixed(3)}deg`, "--size": `${32 + i % 4 * 15}px` } as CSSProperties;
});

export default function HeroIntro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const started = useRef(false);
  const previousOverflow = useRef("");
  const [phase, setPhase] = useState<Phase>("idle");
  const finish = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    dialog.current?.close();
    document.body.style.overflow = previousOverflow.current;

    const heading = document.querySelector<HTMLElement>("h1");
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }, []);

  useEffect(() => {
    const opening = dialog.current!;
    previousOverflow.current = document.body.style.overflow;


    if (!location.hash || (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "reload") {
      opening.showModal();
      document.body.style.overflow = "hidden";
    }
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => { if (media.matches && started.current) finish(); };
    const visibility = () => { opening.dataset.motionPaused = String(document.hidden); };
    media.addEventListener("change", change);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      timers.current.forEach(clearTimeout);
      opening.close();
      document.body.style.overflow = previousOverflow.current;
      media.removeEventListener("change", change);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [finish]);

  function enter() {
    if (started.current) return;
    started.current = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }
    setPhase("flight");
    timers.current = [

      setTimeout(() => setPhase("exit"), 1100),
      setTimeout(finish, 1850),
    ];
  }

  return (
    <dialog ref={dialog} className="hp-opening" data-phase={phase} aria-label="Enter Ansh's portfolio"
      onCancel={e => { e.preventDefault(); finish(); }}
      onKeyDown={e => { if (e.key === "Enter" && !(e.target as HTMLElement).closest(".hp-intro-skip")) { e.preventDefault(); enter(); } }}>
      <div className="hp-entry-top"><span>AT / AFTER DARK</span><button type="button" className="hp-intro-skip" onClick={finish}>Skip intro <ArrowRight size={16} aria-hidden="true" /></button></div>
      <div className="hp-night-scene" aria-hidden="true">
        <div className="hp-stars" /><div className="hp-signal-beam" />
        <div className="hp-full-moon"><svg viewBox="0 0 200 200"><defs><filter id="moon-texture"><feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="5" seed="8"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="gamma" amplitude="1" exponent="1.8" offset="0"/><feFuncG type="gamma" amplitude="1" exponent="1.8" offset="0"/><feFuncB type="gamma" amplitude="1" exponent="1.8" offset="0"/></feComponentTransfer></filter><clipPath id="moon-disc"><circle cx="100" cy="100" r="100"/></clipPath></defs><g clipPath="url(#moon-disc)"><rect width="200" height="200" filter="url(#moon-texture)"/></g></svg></div>
        <div className="hp-night-haze" />
        <div className="hp-skyline hp-skyline-far" />
        <div className="hp-skyline" />
      </div>
      <button className="hp-enter-button" type="button" autoFocus aria-label="Enter portfolio" onClick={enter} aria-disabled={phase !== "idle"}>
        <span className="hp-opening-emblem" aria-hidden="true"><svg viewBox="0 170 338 180" className="hp-emblem-turn"><defs><clipPath id="signal-silhouette"><path d="M6 271 Q23 215 94 190 Q62 228 143 241 L148 207 L156 224 L166 224 L175 207 L180 241 Q258 230 233 190 Q299 210 318 271 Q259 254 247 298 Q194 276 163 332 Q133 278 81 298 Q69 256 6 271Z" /></clipPath></defs><image href="/media/bat-emblem.png" width="338" height="600" clipPath="url(#signal-silhouette)" /></svg></span>
        <span className="hp-opening-name">ANSH TIWARI / THE ALTER EGO</span>
        <span className="hp-entry-prompt">Click the emblem or press Enter <ArrowRight size={18} aria-hidden="true" /></span>
      </button>
      <div className="hp-bat-swarm" aria-hidden="true">{bats.map((style, i) => <span key={i} className="hp-flying-bat" style={style}><svg viewBox="0 0 64 40"><path d="M2 5 16 13 24 14 27 6 30 12 34 12 37 6 40 14 48 13 62 5 56 22Q47 17 44 28Q36 23 32 37Q28 23 20 28Q17 17 8 22Z" /></svg></span>)}</div>

      <span className="sr-only" role="status">{phase === "idle" ? "" : "Opening portfolio"}</span>
    </dialog>
  );
}
