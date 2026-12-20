"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, UserRound } from "lucide-react";
import { person, projects } from "../data/content";
export default function PhotoStack() {
  const [index, setIndex] = useState(0);
  const slides = [
    {
      src: person.photo,
      title: "Yours truly",
      alt: "Portrait placeholder for Ansh Tiwari",
    },
    ...projects.map((p) => ({
      src: p.image,
      title: p.name,
      alt: `${p.name} application screenshot`,
    })),
  ];
  const step = (n: number) =>
    setIndex((i) => (i + n + slides.length) % slides.length);
  return (
    <div className="hp-photo-deck">
      <button
        className="hp-photo-stack"
        onClick={() => step(1)}
        aria-label={`Next photo. Showing ${slides[index].title}`}
      >
        {slides.map((slide, i) => {
          const n = (i - index + slides.length) % slides.length;
          return (
            <span
              key={slide.title}
              className="hp-photo-paper"
              aria-hidden={i !== index}
              style={{
                zIndex: 5 - n,
                transform: `translate(${[0, -14, 17, 3][n]}px,${[0, 5, 9, 14][n]}px) rotate(${[-3, -9, 8, 3][n]}deg) scale(${[1, 0.97, 0.95, 0.93][n]})`,
              }}
            >
              {slide.src ? (
                <Image
                  src={slide.src}
                  alt={i === 0 ? "Ansh Tiwari" : slide.alt}
                  width={500}
                  height={550}
                  sizes="(max-width:700px) 80vw, 360px"
                />
              ) : (
                <span
                  className="hp-photo-placeholder"
                  role="img"
                  aria-label={slide.alt}
                >
                  <UserRound size={100} strokeWidth={1} />
                  <small>YOUR PHOTO GOES HERE</small>
                </span>
              )}
              <span className="hp-photo-caption">
                {slide.title}
                <small>0{i + 1} / 04</small>
              </span>
            </span>
          );
        })}
      </button>
      <div className="hp-photo-controls">
        <button onClick={() => step(-1)} aria-label="Previous photo">
          <ArrowLeft size={17} />
        </button>
        <span aria-live="polite">
          {slides[index].title} · {index + 1} / {slides.length}
        </span>
        <button onClick={() => step(1)} aria-label="Next photo">
          <ArrowRight size={17} />
        </button>
      </div>
      <p className="hp-photo-hint">A little me. A little of what I make.</p>
    </div>
  );
}
