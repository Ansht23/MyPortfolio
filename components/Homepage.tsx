"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  Download,
  Menu,
  X,
  Copy,
  Check,
  Code2,
  Database,
  Braces,
  Layers,
  Terminal,
  MousePointer2,
} from "lucide-react";
import { person, projects, experiments } from "../data/content";
import "./homepage.css";
import "./identity.css";
import PointerEffects from "./PointerEffects";
import HeroIntro from "./HeroIntro";
import PhotoStack from "./PhotoStack";
import {brandPaths} from "../data/brand-paths";
const groups = [
  ["Languages", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  ["Frameworks", "React", "Next.js", "Node.js", "Tailwind CSS"],
  ["Databases", "PostgreSQL", "Prisma", "Supabase", "MySQL", "SQLite"],
  ["Platforms", "Shopify", "Wix Studio", "FlutterFlow"],
  [
    "Tools & practices",
    "Git",
    "Vercel",
    "Postman",
    "Figma",
    "Integration testing",
  ],
];
const jobs = [
  {
    id: "chirro",
    company: "Chirro",
    role: "Software Developer",
    date: "Apr 2025 — Dec 2026",
    location: "Udaipur",
    intro: "Building websites, stores and mobile experiences for real clients.",
    points: [
      "Customized Shopify themes, product pages and collection layouts for 5 e-commerce stores, including ArtBykrii and RareJoyGifts.",
      "Built responsive Wix Studio layouts, CMS collections, dynamic pages and booking forms for 10+ client websites.",
      "Integrated Supabase authentication and REST APIs in a FlutterFlow app and supported its iOS and Android releases.",
    ],
    stack: ["Shopify", "Wix Studio", "FlutterFlow", "Supabase"],
  },
  {
    id: "technology-twist",
    company: "Technology Twist",
    role: "Full Stack Intern",
    date: "Jul — Sep 2024",
    location: "Internship",
    intro: "Connecting responsive interfaces to database-backed web workflows.",
    points: [
      "Built responsive forms and database operations using JavaScript, Java Servlets, JSP and JDBC.",
      "Tested and debugged workflows across browsers.",
    ],
    stack: ["JavaScript", "Java", "JSP", "JDBC"],
  },
];
export default function Homepage() {
  const [menu, setMenu] = useState(false),
    [active, setActive] = useState("chirro"),
    [copied, setCopied] = useState(false);
  useEffect(() => {
    document.documentElement.style.scrollBehavior = matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? "auto"
      : "smooth";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add("hp-visible");
            if (e.target.id.startsWith("job-")) setActive(e.target.id.slice(4));
          }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    document
      .querySelectorAll(".hp-reveal,.hp-job")
      .forEach((e) => observer.observe(e));
    return () => {
      observer.disconnect();
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      location.href = `mailto:${person.email}`;
    }
  }
  const nav = (
    <>
      {["About", "Skills", "Experience", "Work", "Contact"].map((n) => (
        <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMenu(false)}>
          {n}
        </a>
      ))}
    </>
  );
  return (
    <div className="homepage hp-dark">
      <PointerEffects />
      <a href="#hp-main" className="skip-link">
        Skip to content
      </a>
      <HeroIntro />
      <header className="hp-header">
        <Link href="/" className="hp-logo" aria-label="Ansh Tiwari home">
          <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 30 17 8l12 22M10 23h15M23 8h13M30 8v22"/></svg>
        </Link>
        <nav aria-label="Main navigation">{nav}</nav>
        <a
          className="hp-pill hp-resume"
          href="/Ansh_Tiwari_Resume.pdf"
          download
        >
          Resume <span>PDF <Download size={14} aria-hidden="true" /></span>
        </a>
        <button
          className="hp-burger"
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="hp-menu"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      {menu && (
        <nav
          className="hp-mobile-menu"
          id="hp-menu"
          aria-label="Mobile navigation"
        >
          {nav}
        </nav>
      )}
      <main id="hp-main">
        <section className="hp-hero">
          <div className="hp-depth" aria-hidden="true">
            <div className="hp-depth-beam" />
            <div className="hp-depth-glow" />
          </div>
          <div className="hp-pointer-light" aria-hidden="true" />
          <div className="hp-wrap">
            <p className="hp-eyebrow hp-location">BEHIND THE ALTER EGO</p>
            <h1 aria-label="Ansh Tiwari"><span>ANSH</span><span>TIWARI</span></h1>
            <p className="hp-headline">Full-stack developer working with React, Next.js and PostgreSQL. I care about how an interface feels—and what happens behind it.</p>
            <div className="hp-hero-actions">
              <a className="hp-pill hp-main-cta" href="#work">
                See the work{" "}
                <span>
                  <ArrowRight size={20} />
                </span>
              </a>
              <a className="hp-text-link" href="#contact">
                Get in touch <ArrowUpRight size={17} />
              </a>
            </div>
            <a href="#about" className="hp-scroll" aria-label="Scroll to about">
              <ArrowDown size={16} />
              SCROLL TO EXPLORE
            </a>
          </div>
        </section>
        <section id="about" className="hp-about hp-section">
          <div className="hp-wrap">
            <div className="hp-section-head hp-reveal">
              <p className="hp-eyebrow">ABOUT</p>
              <h2>A little about how I build</h2>
            </div>
            <div className="hp-about-grid hp-reveal">
              <PhotoStack />
              <div className="hp-bio">
                <p className="hp-lede">
                  I build web apps and online stores, connecting the interface
                  to the data and workflows that make it useful.
                </p>
                <p>
                  I’m Ansh, a full-stack developer based in Bhilwara. I work
                  with React, Next.js, TypeScript and Node.js, with PostgreSQL
                  behind the scenes.
                </p>
                <p>
                  My work spans 15+ client websites, a published mobile app, and
                  full-stack projects built around inventory, collaboration and
                  data.
                </p>
                <p>
                  In my projects, I pay attention to the less visible parts:
                  validating prices on the server, keeping permissions explicit,
                  and testing what happens when requests fail or edits collide.
                  The source is linked below if you want to look closer.
                </p>
                <a
                  className="hp-text-link"
                  href={person.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  See what I’m building <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="skills" className="hp-toolbox hp-section">
          <div className="hp-wrap">
            <div className="hp-section-head hp-reveal">
              <p className="hp-eyebrow">TOOLBOX</p>
              <h2>What I build with</h2>
            </div>
            <div className="hp-skill-list hp-reveal">
              {groups.map(([name, ...items], i) => {

                return (
                  <div className="hp-skill-row" key={name}>
                    <h3>{name}</h3>
                    <div>
                      {items.map((s, j) => (
                        <span className="hp-chip" key={s}>
                          {brandPaths[s] ? <svg className="hp-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={brandPaths[s]}/></svg> : <span className="hp-practice-mark" aria-hidden="true">✓</span>}
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        <section id="experience" className="hp-experience hp-section">
          <div className="hp-wrap hp-experience-grid">
            <aside>
              <p className="hp-eyebrow">EXPERIENCE</p>
              <h2>Where I’ve been</h2>
              <nav aria-label="Experience navigation">
                {jobs.map((j) => (
                  <a
                    href={`#job-${j.id}`}
                    className={active === j.id ? "is-active" : ""}
                    key={j.id}
                  >
                    <i />
                    <span>
                      <strong>{j.company}</strong>
                      <small>{j.role}</small>
                    </span>
                  </a>
                ))}
              </nav>
            </aside>
            <div>
              {jobs.map((j) => (
                <article
                  id={`job-${j.id}`}
                  className="hp-job hp-reveal"
                  key={j.id}
                >
                  <p className="hp-job-date">
                    {j.date} <span>· {j.location}</span>
                  </p>
                  <h3>{j.role}</h3>
                  <p>{j.intro}</p>
                  <ul>
                    {j.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div className="hp-tags">
                    {j.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="work" className="hp-work hp-section">
          <div className="hp-wrap">
            <div className="hp-section-head hp-reveal">
              <p className="hp-eyebrow">SELECTED WORK</p>
              <h2>Selected projects & engineering decisions</h2>
            </div>
            {projects.map((p, i) => (
              <article className="hp-project hp-reveal" key={p.id}>
                <a
                  className="hp-project-image"
                  style={{ background: p.color }}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${p.name} live app`}
                >
                  <Image
                    src={p.image}
                    width={900}
                    height={600}
                    sizes="(max-width: 700px) 90vw, 550px"
                    alt={`${p.name} application screenshot`}
                  />
                  <span>
                    <ArrowUpRight size={24} />
                  </span>
                </a>
                <div>
                  <p className="hp-project-index">
                    0{i + 1} / {p.category}
                  </p>
                  <h3>{p.name}</h3>
                  <p className="hp-project-description">{p.description}</p>
                  <p>{p.details}</p>
                  <div className="hp-tags">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="hp-project-actions">
                    <a
                      className="hp-pill"
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Explore the app <ArrowUpRight size={17} />
                    </a>
                    <a
                      className="hp-text-link"
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source code <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                  <details>
                    <summary>
                      Under the hood <span>+</span>
                    </summary>
                    <ul>
                      {p.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    {p.extra && (
                      <a
                        className="hp-text-link"
                        href={p.extra.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {p.extra.label} <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                    {p.id === "maison" && (
                      <small>Demo checkout is simulated.</small>
                    )}
                  </details>
                </div>
              </article>
            ))}
            <a
              className="hp-github-card hp-reveal"
              href={person.github}
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={32} />
              <div>
                <h3>More behind the scenes.</h3>
                <p>
                  Explore the code, commits and smaller experiments on GitHub.
                </p>
              </div>
              <ArrowUpRight size={25} />
            </a>
          </div>
        </section>
        <section className="hp-rest hp-section">
          <div className="hp-wrap">
            <div className="hp-section-head hp-reveal">
              <p className="hp-eyebrow">THE REST OF IT</p>
              <h2>A foundation. A little curiosity.</h2>
            </div>
            <div className="hp-rest-grid hp-reveal">
              <article>
                <p className="hp-eyebrow">EDUCATION</p>
                <h3>B.Tech in Information Technology</h3>
                <p>M. L. V. Textile & Engineering College, Bhilwara</p>
                <p>Rajasthan Technical University</p>
                <strong>CGPA 8.9 · May 2025</strong>
              </article>
              <article>
                <p className="hp-eyebrow">SIDE PROJECTS</p>
                {experiments.map((e) => (
                  <a href={e.url} target="_blank" rel="noreferrer" key={e.name}>
                    <span>
                      <strong>{e.name}</strong>
                      <small>{e.kind}</small>
                    </span>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </article>
            </div>
          </div>
        </section>
        <section id="contact" className="hp-contact hp-section">
          <div className="hp-wrap">
            <div className="hp-reveal">
              <h2>
                Let’s build
                <br />
                something.
              </h2>
              <p>
                Have a project, a role, or a technical question in mind?
                <br />
                I’m happy to walk through the code, discuss tradeoffs, or hear what you would approach differently.
              </p>
              <div className="hp-email-row">
                <a href={`mailto:${person.email}`}>{person.email}</a>
                <button aria-label="Copy email address" onClick={copy}>
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
                <span className="sr-only" role="status">
                  {copied ? "Email copied" : ""}
                </span>
              </div>
              <div className="hp-socials">
                <a
                  className="hp-pill"
                  href={person.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  className="hp-pill"
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a className="hp-pill" href="/Ansh_Tiwari_Resume.pdf" download>
                  Resume <Download size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="hp-footer">
        <p className="hp-footer-build">
          ©2026 Ansh Tiwari <span aria-hidden="true">·</span> Built with Next.js,
          React, TypeScript and CSS · Coded with Codex
        </p>
        <p>
          Idea and design inspiration:{" "}
          <a href="https://www.aahil-khan.xyz/" target="_blank" rel="noreferrer">
            Aahil Khan
          </a>
        </p>
        <a href="#hp-main" className="hp-back-top">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </footer>
    </div>
  );
}
