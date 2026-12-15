"use client";
import { useState, useEffect, useRef } from "react";
import {
  Sun,
  Moon,
  ArrowDown,
  Download,
  ArrowUpRight,
  Mail,
  Copy,
  Check,
  X,
  Play,
  ArrowUp,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { Button } from "./button";
import dynamic from "next/dynamic";
const loading = () => (
  <p role="status" className="p-8">
    Opening demo…
  </p>
);
const Pulse = dynamic(() => import("./demos/pulse"), { loading });
const Relay = dynamic(() => import("./demos/relay"), { loading });
const Forma = dynamic(() => import("./demos/forma"), { loading });
const compareUrl =
  "https://devlens-ansht23.vercel.app/?repo=vercel%2Fnext.js&view=Compare&vs=react%2Freact";
const tours = {
  Maison: [
    [
      "Choose a Marais chair and add it to your bag.",
      "/piece/m1",
      "Choose chair",
    ],
    ["Use MAISON10 at checkout and place a demo order.", "/bag", "Open bag"],
    [
      "Pack your order in Studio. Cancel before shipping to see stock return.",
      "/admin",
      "Open Studio",
    ],
  ],
  Flowdesk: [
    ["Move a launch task from Backlog to In progress.", "", "Open board"],
    [
      "Open Brief, type a draft and switch to Board. Return to Brief to recover your text.",
      "",
      "Try drafts",
    ],
    [
      "Create a viewer invite and open it in a private window to try read-only access.",
      "",
      "Try sharing",
    ],
  ],
  DevLens: [
    [
      "Compare the stars and forks of Next.js and React.",
      compareUrl,
      "Compare repos",
    ],
    [
      "Scroll to Language mix. The bars show each language’s share of its own repository.",
      compareUrl,
      "Explore language mix",
    ],
    [
      "Choose Export comparison to save a Markdown table with both snapshot dates.",
      compareUrl,
      "Open comparison",
    ],
  ],
};
function Tour({ name }: { name: keyof typeof tours }) {
  const [step, advance] = useState(0);
  const [text, path, action] = tours[name][step];
  return (
    <details className="tour">
      <summary>Try a walkthrough</summary>
      <div aria-live="polite">
        <small>STEP {step + 1} / 3</small>
        <p>{text}</p>
      </div>
      <div className="actions">
        <a
          href={
            path.startsWith("https")
              ? path
              : "https://" + name.toLowerCase() + "-ansht23.vercel.app" + path
          }
          target="_blank"
          rel="noopener noreferrer"
        >
          {action}
          <ArrowUpRight />
        </a>
        {step > 0 && <button onClick={() => advance(step - 1)}>Back</button>}
        <button onClick={() => advance((step + 1) % 3)}>
          {step === 2 ? "Start over" : "Next step →"}
        </button>
      </div>
    </details>
  );
}
const git = "https://github.com/Ansht23",
  email = "anshtiwari231102@gmail.com";
const profiles = {
  instagram: "https://www.instagram.com/anshtiwari.23/",
  x: "https://x.com/shuttupansh",
  discord: "anshhhtiwari",
};
function Community() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-7 flex flex-wrap gap-6 text-base">
      <a className="inline-flex items-center gap-1" href={profiles.instagram}>
        Instagram <ArrowUpRight size={16} />
      </a>
      {profiles.x && (
        <a className="inline-flex items-center gap-1" href={profiles.x}>
          X / Twitter <ArrowUpRight size={16} />
        </a>
      )}
      {profiles.discord &&
        (profiles.discord.startsWith("https://") ? (
          <a className="inline-flex items-center gap-1" href={profiles.discord}>
            Discord <ArrowUpRight size={16} />
          </a>
        ) : (
          <button
            className="inline-flex items-center gap-2"
            title={`Copy Discord username @${profiles.discord}`}
            aria-live="polite"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(profiles.discord);
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              } catch {
                window.prompt("Copy Discord username", profiles.discord);
              }
            }}
          >
            {copied ? "Username copied" : `Discord · @${profiles.discord}`}
            {copied ? <Check size={15} /> : <Copy size={15} />}
          </button>
        ))}
    </div>
  );
}
const projects = [
  {
    title: "Pulse",
    live: "https://pulse-next-tau.vercel.app",
    kind: "Sales dashboard",
    text: "A sales dashboard that breaks revenue down by plan. Add a sample sale and switch between 7 and 14 days to see how the totals change.",
    component: Pulse,
    detail:
      "Daily totals and plan breakdowns come from the same list of sales. A fixed sample period makes it easy to compare the two reporting windows.",
  },
  {
    title: "Forma",
    live: "https://forma-next-beta.vercel.app",
    kind: "Print shop",
    text: "A small shop for prints drawn in code. Try changing quantities in the bag, then walk through a simulated checkout.",
    component: Forma,
    detail:
      "React draws the artwork with SVG curves. The cart stores quantities and calculates the total on every change. Checkout uses no payment details.",
  },
  {
    title: "Relay",
    live: "https://relay-next-omega.vercel.app",
    kind: "Project board",
    text: "A release board you can use without dragging cards. Move tasks between stages with a keyboard, a mouse or a tap.",
    component: Relay,
    detail:
      "Button controls let keyboard and touch users move tasks without dragging. The standalone app validates each column and task title before saving.",
  },
];
function Social() {
  return (
    <div className="social flex items-center gap-5">
      <a href={git} aria-label="GitHub">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          <path d="M9 22v-3c-4 1-4-2-6-2.5M15 22v-4c0-1-.4-1.7-1-2 4-.4 7-2 7-7 0-1.5-.6-2.7-1.6-3.7.3-1 .4-2-.1-3.3-1.7 0-3.1.9-4 1.5a14 14 0 0 0-6.6 0C7.8 2.9 6.4 2 4.7 2c-.5 1.3-.4 2.3-.1 3.3A5 5 0 0 0 3 9c0 5 3 6.6 7 7-.6.4-1 1-1 2" />
        </svg>
      </a>
      <a
        aria-label="LinkedIn"
        href="https://www.linkedin.com/in/ansh-tiwari23/"
        className="linked"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <circle cx="4.4" cy="4.5" r="2.3" />
          <path d="M2.4 8h4v13.5h-4zM9.2 8h3.9v1.85c.85-1.45 2.27-2.22 4.18-2.22 3.6 0 4.92 2.32 4.92 6.03v7.84h-4.12v-7.47c0-1.97-.6-3.04-2.22-3.04-1.87 0-2.55 1.27-2.55 3.31v7.2H9.2z" />
        </svg>
      </a>
      <a aria-label="Email Ansh" href={"mailto:" + email}>
        <Mail />
      </a>
    </div>
  );
}
function Clock() {
  const [time, set] = useState("");
  useEffect(() => {
    const tick = () =>
      set(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }),
      );
    tick();
    let id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="clock flex items-center gap-3">
      {+time.slice(0, 2) >= 6 && +time.slice(0, 2) < 18 ? <Sun /> : <Moon />}
      Bhilwara, India · {time} IST
    </div>
  );
}
const slides = [
  ["ansh.jpg", "Yours truly", "Ansh Tiwari"],
  ["maison.jpg", "Maison", "Maison storefront"],
  ["flowdesk.jpg", "Flowdesk", "Flowdesk board"],
  ["devlens.jpg", "DevLens", "DevLens analytics"],
];
function Stack() {
  const [index, flip] = useState(0);
  return (
    <button
      className="stack"
      onClick={() => flip((index + 1) % slides.length)}
      title="Flip through the project photos"
    >
      <svg className="rays" viewBox="0 0 50 45">
        <path d="M5 22L10 3M16 29Q20 20 34 11M24 39L46 37" />
      </svg>
      {slides.map(([src, title, alt], i) => {
        const n = (i - index + slides.length) % slides.length;
        return (
          <motion.span
            className="paper"
            aria-hidden={i !== index}
            key={src}
            animate={{
              rotate: [4, -10, 13, -4][n],
              x: [0, -37, 32, 0][n],
              y: [0, 5, 0, 0][n],
              scale: [1, 0.98, 0.97, 0.93][n],
            }}
            transition={{ type: "spring", stiffness: 180, damping: 20 }}
            style={{ zIndex: 5 - n }}
          >
            <Image
              sizes="(max-width:760px) 52vw, (max-width:1300px) 22vw, 290px"
              width={460}
              height={460}
              src={"/" + src}
              alt={alt}
              priority={i === 0}
            />
            <span>
              {i === index && (
                <span className="sr-only">Next photo. Showing </span>
              )}
              {title}
              <small>0{i + 1} / 04</small>
            </span>
          </motion.span>
        );
      })}
      <span className="hint">
        Flip through
        <svg viewBox="0 0 77 54">
          <path d="M2 48C40 53 50 19 34 26S41 63 70 5M58 11L71 4L74 18" />
        </svg>
      </span>
    </button>
  );
}
function Project({ index }: { index: number }) {
  const { title, kind, text, component: Demo, detail, live } = projects[index],
    ref = useRef<HTMLDialogElement>(null);
  const [open, set] = useState(false);
  function show() {
    set(true);
    ref.current?.showModal();
  }
  return (
    <article className="project">
      <button
        className={"cover c" + index}
        onClick={show}
        aria-label={"Try demo · " + title}
      >
        <Image
          sizes="(max-width:760px) 80vw, (max-width:1200px) 40vw, 510px"
          width={860}
          height={560}
          src={"/" + title.toLowerCase() + ".png"}
          alt={title + " preview"}
        />
        <span>
          <Play size={17} /> Try demo
        </span>
      </button>
      <div>
        <div className="title">
          <h3>{title}</h3>
          <small>{kind}</small>
        </div>
        <p>{text}</p>
        <div className="actions">
          <a href={live}>
            Live app <ArrowUpRight />
          </a>
          <button onClick={show}>
            Try demo <ArrowUpRight />
          </button>
          <a href={git + "/" + title.toLowerCase() + "-next"}>
            Source <ArrowUpRight />
          </a>
        </div>
        <details>
          <summary>Behind the build</summary>
          <p>
            {detail} A Node.js API validates updates. The live app saves them in
            your browser, while the local development version uses SQLite.
          </p>
        </details>
      </div>
      <dialog aria-label={title + " demo"} ref={ref} onClose={() => set(false)}>
        <div className="bar">
          Interactive demo · Resets on close
          <button aria-label="Close demo" onClick={() => ref.current?.close()}>
            <X />
          </button>
        </div>
        {open && <Demo useData={useState} />}
      </dialog>
    </article>
  );
}
export default function Home() {
  const [copied, set] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <div className="shell" id="top">
        <nav className="flex items-center">
          <a className="logo" href="#top" aria-label="at. Ansh Tiwari">
            at.
          </a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">
            Contact <ArrowUpRight />
          </a>
        </nav>
        <main>
          <section className="hero">
            <div>
              <Clock />
              <h1>
                Hi, I’m{" "}
                <em>
                  Ansh
                  <svg viewBox="0 0 170 16" preserveAspectRatio="none">
                    <path d="M2 14Q85 -2 168 7Q84 4 2 16" fill="currentColor" />
                  </svg>
                </em>
                .
              </h1>
              <p>
                <strong>Full-stack developer based in Rajasthan.</strong> I
                build web apps with Next.js and Node.js, from the first screen
                to the API behind it.
              </p>
              <div className="heroActions">
                <Button asChild>
                  <a href="#work">
                    View my work <ArrowDown size={18} />
                  </a>
                </Button>
                <a
                  className="resumeDownload"
                  href="/Ansh_Tiwari_Resume.pdf?v=d05281e8"
                  download="Ansh_Tiwari_Resume.pdf"
                  aria-label="Download résumé (PDF) · Ansh Tiwari"
                >
                  <Download size={17} aria-hidden="true" /> Download résumé
                </a>
                <Social />
              </div>
            </div>
            <Stack />
          </section>
          <section id="work">
            <h2>Featured projects</h2>
            <article className="maison">
              <a
                href="https://maison-ansht23.vercel.app"
                aria-label="Shop the Maison demo"
              >
                <Image
                  src="/maison.jpg"
                  sizes="(max-width:760px) 89vw, (max-width:1280px) 46vw, 582px"
                  width={1360}
                  height={900}
                  alt="Maison furniture storefront"
                />
              </a>
              <div>
                <small>Featured · Full-stack e-commerce</small>
                <h3>Maison</h3>
                <p>
                  Buy a chair in the demo store, then switch to the seller
                  dashboard to pack the order. Cancel it before shipping and
                  watch the stock return.
                </p>
                <p className="proof">
                  One PostgreSQL transaction records the order and updates
                  stock.
                </p>
                <div className="actions">
                  <a href="https://maison-ansht23.vercel.app">
                    Store <ArrowUpRight />
                  </a>
                  <a href="https://maison-ansht23.vercel.app/admin">
                    Dashboard <ArrowUpRight />
                  </a>
                  <a href="https://github.com/Ansht23/maison">
                    Source <ArrowUpRight />
                  </a>
                </div>
                <Tour name="Maison" />
                <details>
                  <summary>Behind the build</summary>
                  <p>
                    Each visitor gets a private store. The Next.js API checks
                    prices and offers, then uses Prisma to record the order and
                    update inventory in one PostgreSQL transaction on Neon.
                    Payments are simulated.
                  </p>
                </details>
              </div>
            </article>
            {[
              {
                name: "Flowdesk",
                label: "Team collaboration",
                description:
                  "Plan a website launch with a shared board, calendar and project brief. Invite an editor or a viewer and see how their permissions change what they can do.",
                detail:
                  "PostgreSQL locks the workspace while a change is saved. Each task and brief has a revision number, so a stale edit can’t silently overwrite a teammate’s work. Active shared workspaces refresh every six seconds.",
              },
              {
                name: "DevLens",
                label: "Developer analytics",
                description:
                  "Look up a GitHub username, compare two public repositories and export a report. Try the README checklist or explore commit patterns by weekday.",
                detail:
                  "The Next.js backend collects public GitHub activity and caches snapshots in Neon. The charts label their sample sizes and the report shows the collection date, even when GitHub is unavailable.",
              },
            ].map(({ name, label, description, detail }) => {
              const slug = name.toLowerCase(),
                url = "https://" + slug + "-ansht23.vercel.app";
              return (
                <article className={"maison " + slug} key={name}>
                  <a href={url}>
                    <Image
                      src={"/" + slug + ".jpg"}
                      sizes="(max-width:760px) 89vw, (max-width:1280px) 46vw, 582px"
                      width={1440}
                      height={970}
                      alt={name + " application preview"}
                    />
                  </a>
                  <div>
                    <small>Featured · {label}</small>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <p className="proof">
                      {slug === "devlens"
                        ? "Cached snapshots keep reports available during GitHub rate limits."
                        : "Revision checks protect teammates’ saved edits from stale updates."}
                    </p>
                    <div className="actions">
                      {slug === "devlens" && (
                        <a href={compareUrl}>
                          Compare repos <ArrowUpRight />
                        </a>
                      )}
                      <a href={url}>
                        Live app <ArrowUpRight />
                      </a>
                      <a href={git + "/" + slug}>
                        Source <ArrowUpRight />
                      </a>
                    </div>
                    <Tour name={slug === "devlens" ? "DevLens" : "Flowdesk"} />
                    <details>
                      <summary>Behind the build</summary>
                      <p>{detail}</p>
                    </details>
                  </div>
                </article>
              );
            })}
            <h2>Small experiments</h2>
            <div className="projects">
              {projects.map((p, i) => (
                <Project key={p.title} index={i} />
              ))}
            </div>
          </section>
          <section id="about">
            <h2>About me</h2>
            <div className="about">
              <div>
                <p>
                  I’m Ansh Tiwari, a developer from Bhilwara. Working on online
                  stores taught me to pay attention to both sides of a screen. A
                  product page needs to be easy to browse on a phone and easy
                  for the store owner to update.
                </p>
                <p>
                  That’s what drew me to full-stack development. In my own
                  projects, I use React and Next.js for the interface and
                  Node.js for the API. I like working through details like how a
                  cart handles a quantity change or where a task goes after a
                  refresh.
                </p>
                <div className="tags">
                  {"Next.js,React,TypeScript,Node.js,JavaScript,Tailwind CSS,REST APIs,PostgreSQL,Supabase,Git,Shopify,Wix Studio"
                    .split(",")
                    .map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                </div>
              </div>
              <div className="jobs">
                {[
                  [
                    "Apr 2025 – Dec 2026",
                    "Software Developer · Chirro",
                    "Worked on responsive interfaces, content management, API integration and production support.",
                  ],
                  [
                    "Jul – Sep 2024",
                    "Full Stack Intern · Technology Twist",
                    "Built forms and database operations with JavaScript, Java Servlets, JSP and JDBC.",
                  ],
                  [
                    "May 2025",
                    "B.Tech · Information Technology",
                    "M. L. V. Textile & Engineering College, Rajasthan Technical University · 8.9 CGPA",
                  ],
                ].map(([date, title, body]) => (
                  <article key={title}>
                    <small>{date}</small>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <section id="contact">
            <h2>Let’s talk</h2>
            <div className="email">
              <a href={"mailto:" + email}>{email}</a>
              <button
                aria-label={copied ? "Email copied" : "Copy email"}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(email);
                    set(true);
                    setTimeout(() => set(false), 1800);
                  } catch {
                    window.prompt("Copy email", email);
                  }
                }}
              >
                {copied ? <Check /> : <Copy />}
              </button>
            </div>
            <Community />
          </section>
        </main>
        <footer className="bottom">
          <Social />
          <a href="#top">
            Back to top <ArrowUp size={17} />
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}
