"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Clock,
  Menu,
  X,
  Plus,
  Minus,
  Link2,
  Check,
} from "lucide-react";
const HeroShader = dynamic(() => import("@/components/hero-shader"), {
  ssr: false,
});
const nav = [
  ["Projects", "projects"],
  ["Studio", "studio"],
  ["Journal", "journal"],
  ["Connect", "connect"],
];
const projects = [
  {
    name: "Narrativ",
    type: "Digital experience · Creative development",
    description:
      "Winner of Site of the Month 2025 — an interactive 3D showcase driving record engagement",
    video: "hf_20260516_122702_390f5305-8719-41d5-ae80-d23ab3796c28.mp4",
    detail:
      "An immersive, story-first direction for a brand with something to say. Rich motion, expressive typography and a considered interaction system turn a portfolio into an experience.",
    services: ["Art direction", "UX & UI design", "Creative development"],
    className: "narrativ",
  },
  {
    name: "Luminar",
    type: "Brand strategy · Web design",
    description:
      "Transforming a dated platform into a conversion-focused brand experience",
    video: "hf_20260516_123323_f909c2b8-ff6c-4edf-882b-8ebcdbe389b5.mp4",
    detail:
      "Clarity at every touchpoint. A renewed visual identity and a carefully structured digital platform bring a sharper point of view to a growing brand.",
    services: ["Brand strategy", "Visual identity", "Website design"],
    className: "luminar",
  },
];
const articles = [
  {
    category: "Perspective",
    title: "A good website looks right. A great one feels inevitable.",
    read: "4 min read",
    art: "art-glass",
    body: [
      "The most effective websites make a complex business feel simple. That begins before the first layout: understanding who you serve, what they need, and what makes your approach distinct.",
      "Design gives that strategy a shape. Type establishes a voice, navigation creates a rhythm, and motion helps people understand where to look next. Each choice should earn its place.",
      "Start with one question: what should someone understand in the first ten seconds? Build the experience around that answer, then test it with people who have never met your brand.",
    ],
  },
  {
    category: "Process",
    title: "Why we start with questions, not moodboards.",
    read: "3 min read",
    art: "art-type",
    body: [
      "A moodboard can show a direction. It cannot explain why that direction matters. Before we collect references, we ask about the audience, the business, and the change the project needs to create.",
      "A useful discovery session produces a shared problem statement, a clear set of priorities and a practical definition of success. Those become the criteria we use to evaluate ideas.",
      "Once the right questions are on the table, visual exploration gets more focused. The goal is to find a direction that belongs to the brand and works for its audience.",
    ],
  },
  {
    category: "Field notes",
    title: "Less noise. More signal. A case for considered design.",
    read: "5 min read",
    art: "art-orbit",
    body: [
      "Attention is finite. Every extra animation, message and call to action asks a visitor to spend a little more of it. A considered interface makes that spending worthwhile.",
      "Restraint means choosing a hierarchy. One strong headline can do more than five competing messages. A quiet layout makes a distinctive detail memorable.",
      "Audit a page by removing an element at a time. If the meaning gets clearer, keep it out. If the experience loses something useful, put it back with purpose.",
    ],
  },
];
const faqs = [
  [
    "What kind of brands do you work with?",
    "We collaborate with ambitious founders, growing businesses and established teams ready for a new chapter. The best fit is a team that values clear thinking, thoughtful design and open collaboration.",
  ],
  [
    "Can we work together remotely?",
    "Absolutely. Our process is built for remote collaboration, with shared workspaces, scheduled check-ins and clear feedback rounds. We agree on a working rhythm that suits your time zone.",
  ],
  [
    "How long does a project usually take?",
    "A focused brand or website project typically takes 4–10 weeks. Scope, content readiness and development complexity affect the schedule. We map out milestones together before starting.",
  ],
  [
    "How do you price your work?",
    "Every engagement is scoped around your goals and deliverables. After an introductory conversation, we prepare a tailored proposal with the investment, timeline and responsibilities clearly outlined.",
  ],
  [
    "Do you offer support after launch?",
    "Yes. We can plan a handover, training and ongoing design or development support around your needs. Post-launch scope is agreed as part of the proposal.",
  ],
];
function RollButton({
  children,
  href = "#connect",
  dark = false,
  onClick,
}: {
  children: string;
  href?: string;
  dark?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`roll-button group ${dark ? "dark" : ""}`}
    >
      <span className="roll-window">
        <span className="roll-text">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
      </span>
      <span className="button-arrow">
        <ArrowRight size={16} />
      </span>
    </a>
  );
}
function Badge({ number, children }: { number: string; children: string }) {
  return (
    <div className="section-badge">
      <span>{number}</span>
      <p>{children}</p>
    </div>
  );
}
function LondonClock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/London",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock">
      <Clock size={14} />
      <span>{time} in London</span>
    </span>
  );
}
function Star() {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      <path d="m19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6-.4-3 3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z" />
    </svg>
  );
}
function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    el?.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      el?.close();
      requestAnimationFrame(() => trigger?.focus({ preventScroll: true }));
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="detail-modal"
      aria-label={title}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-inner">
        <button
          className="close-button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
function ProjectVideo({ project }: { project: (typeof projects)[number] }) {
  const [failed, setFailed] = useState(false);
  return (
    <>
      {!failed && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${project.name} project preview`}
          onError={() => setFailed(true)}
        >
          <source
            src={`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/${project.video}`}
            type="video/mp4"
          />
        </video>
      )}
      <span className="project-fallback" aria-hidden="true">
        {project.name}
        <small>A new perspective.</small>
      </span>
    </>
  );
}
export default function Home() {
  const [menu, setMenu] = useState(false),
    [project, setProject] = useState<number | null>(null),
    [article, setArticle] = useState<number | null>(null),
    [openFaq, setOpenFaq] = useState<number | null>(0),
    [service, setService] = useState(0),
    [draft, setDraft] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Hi Axion Studio,\n\nI'm ${data.get("name")} (${data.get("email")}).\nI'm interested in ${data.get("service")}.\nBudget: ${data.get("budget")}\n\n${data.get("message")}`;
    window.location.href = `mailto:hello@axion.studio?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(body)}`;
    setDraft(true);
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="hero" id="top">
        <div className="hero-art" aria-hidden="true">
          <div className="glass-fallback" />
          {!reduced && <HeroShader />}
        </div>
        <div className="nav-wrap">
          <nav aria-label="Main navigation" className="navigation">
            <a href="#top" className="logo" aria-label="Axion Studio home">
              AX
            </a>
            <div className="desktop-links">
              {nav.map(([label, id]) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
            </div>
            <div className="nav-right">
              <span className="availability">
                <i />
                Taking on projects for Q1 2026
              </span>
              <LondonClock />
              <RollButton dark>Book a strategy call</RollButton>
            </div>
            <button
              className="menu-toggle"
              onClick={(event) => {
                event.currentTarget.focus();
                setMenu(true);
              }}
              aria-expanded={menu}
              aria-controls="mobile-menu"
            >
              Menu <Menu size={16} />
            </button>
          </nav>
        </div>
        <div className="hero-content container">
          <p className="eyebrow">Axion Studio</p>
          <h1>
            We craft digital experiences
            <br className="hidden sm:block" /> for brands ready to dominate
            <br className="hidden sm:block" /> their category online.
          </h1>
          <div className="hero-actions">
            <RollButton>Start a project</RollButton>
            <a className="partner-badge" href="#projects">
              <Star />
              <span>Certified Partner</span>
              <b>Featured</b>
            </a>
          </div>
          <a
            className="scroll-cue"
            href="#studio"
            aria-label="Explore our studio"
          >
            <ArrowDown size={16} />
            <span>Scroll to explore</span>
          </a>
        </div>
      </header>
      <main id="main">
        <section id="studio" className="section about">
          <div className="container">
            <Badge number="1">Introducing Axion</Badge>
            <h2>
              Strategy-led creatives, delivering
              <br className="hidden sm:block" /> results in digital and beyond.
            </h2>
            <div className="about-grid">
              <div className="about-small">
                <Image
                  src="/images/studio-detail.webp"
                  width={438}
                  height={346}
                  alt="Designer working on a laptop in a bright studio"
                />
              </div>
              <div className="about-copy">
                <p>
                  Through research,
                  <br className="hidden xl:block" /> creative thinking and
                  <br className="hidden xl:block" /> iteration we help growing
                  <br className="hidden xl:block" /> brands realize their
                  <br className="hidden xl:block" /> digital full potential.
                </p>
                <RollButton href="#approach">About our studio</RollButton>
              </div>
              <div className="about-large">
                <Image
                  src="/images/studio.webp"
                  width={900}
                  height={600}
                  alt="Creative team reviewing a wall of design sketches and sticky notes"
                />
              </div>
            </div>
            <div className="studio-principles">
              <span>Independent minds. Shared ambition.</span>
              <span>Strategy at the core</span>
              <span>Craft in every detail</span>
              <span>
                Partners from day one <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </section>
        <section id="projects" className="section projects">
          <div className="container">
            <Badge number="2">Featured client work</Badge>
            <div className="section-heading">
              <h2 className="large-heading">Our projects</h2>
              <p>
                A little different.
                <br />
                Always with a purpose.
              </p>
            </div>
            <div className="project-grid">
              {projects.map((p, i) => (
                <article key={p.name} className="project-card">
                  <button
                    className={`project-media group ${p.className}`}
                    onClick={() => setProject(i)}
                    aria-label={`View ${p.name} case study`}
                  >
                    <ProjectVideo project={p} />
                    <span className={`project-link ${i === 1 ? "dark" : ""}`}>
                      <span>{i === 0 ? "Learn more" : "View case study"}</span>
                      {i === 0 ? <Link2 size={15} /> : <ArrowRight size={15} />}
                    </span>
                    <span className="project-index">
                      0{i + 1} / SELECTED WORK
                    </span>
                  </button>
                  <p className="project-description">{p.description}</p>
                  <div className="project-meta">
                    <h3>{p.name}</h3>
                    <span>{p.type}</span>
                  </div>
                </article>
              ))}
            </div>
            <p className="work-note">
              <span className="tiny-cross">✳</span> Every brand has a next
              chapter.{" "}
              <a href="#connect">
                Let’s write yours <ArrowUpRight size={14} />
              </a>
            </p>
          </div>
        </section>
        <section id="services" className="section services">
          <div className="container">
            <Badge number="3">What we bring to the table</Badge>
            <div className="two-column">
              <div>
                <h2>
                  Big-picture thinking.
                  <br />
                  Detail-level doing.
                </h2>
                <p className="section-intro">
                  From that first spark to the final interaction, we connect the
                  dots between your brand and the people who matter.
                </p>
                <a href="#connect" className="text-link">
                  Find your next move <ArrowUpRight size={17} />
                </a>
                <div className="service-sculpture" aria-hidden="true">
                  <div />
                  <div />
                  <div />
                  <div />
                  <div />
                  <div />
                  <span>Good things take shape.</span>
                </div>
              </div>
              <div className="service-list">
                {[
                  {
                    title: "Strategy & discovery",
                    text: "Finding the right direction before making the first move. We uncover what makes your brand matter and build a clear foundation for everything that follows.",
                    tags: [
                      "Brand positioning",
                      "Research & insights",
                      "Creative direction",
                    ],
                  },
                  {
                    title: "Brand identity",
                    text: "A distinct identity with room to grow. We shape cohesive visual and verbal systems that make your brand recognizable at every touchpoint.",
                    tags: [
                      "Visual identity",
                      "Art direction",
                      "Brand guidelines",
                    ],
                  },
                  {
                    title: "Web design & development",
                    text: "Digital experiences that balance character with clarity. We design and build responsive websites with considered interactions and an intuitive path forward.",
                    tags: [
                      "UX & UI design",
                      "Creative development",
                      "Interaction design",
                    ],
                  },
                  {
                    title: "Ongoing creative partnership",
                    text: "A creative team in your corner. From evolving your website to shaping the next campaign, we help your brand keep moving with consistency and purpose.",
                    tags: [
                      "Design support",
                      "Website evolution",
                      "Creative campaigns",
                    ],
                  },
                ].map((s, i) => (
                  <div
                    className={`service-item ${service === i ? "active" : ""}`}
                    key={s.title}
                  >
                    <button
                      aria-expanded={service === i}
                      aria-controls={`service-${i}`}
                      onClick={() => setService(service === i ? -1 : i)}
                    >
                      <span className="item-number">0{i + 1}</span>
                      <h3>{s.title}</h3>
                      {service === i ? <Minus size={19} /> : <Plus size={19} />}
                    </button>
                    <div
                      id={`service-${i}`}
                      hidden={service !== i}
                      className="service-body"
                    >
                      <p>{s.text}</p>
                      <div className="tags">
                        {s.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="approach" className="section approach">
          <div className="container">
            <Badge number="4">The way we work</Badge>
            <div className="section-heading">
              <h2>
                A clear process.
                <br />
                Room for the unexpected.
              </h2>
              <p>
                Close collaboration. Honest conversations.
                <br />
                Good energy, from start to finish.
              </p>
            </div>
            <div className="process-grid">
              {[
                {
                  title: "Discover",
                  text: "We listen, ask better questions and get to the heart of your ambition. Together, we define the challenge worth solving.",
                  mark: "◎",
                },
                {
                  title: "Define",
                  text: "We turn insights into a shared direction. A focused strategy, a clear scope and a creative vision to rally around.",
                  mark: "↗",
                },
                {
                  title: "Create",
                  text: "We explore, design and build. Ideas become tangible through close collaboration and thoughtful iteration.",
                  mark: "✳",
                },
                {
                  title: "Launch & evolve",
                  text: "We bring it all into the world, sweat the final details and equip your team for whatever comes next.",
                  mark: "↗",
                },
              ].map((p, i) => (
                <article key={p.title}>
                  <div className={`process-mark mark-${i}`} aria-hidden="true">
                    {p.mark}
                  </div>
                  <span className="process-number">0{i + 1} /</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
            <div className="approach-footer">
              <span>
                <i /> Small team. Direct access. No handoffs.
              </span>
              <RollButton href="#connect">Let’s make something</RollButton>
            </div>
          </div>
        </section>
        <section id="journal" className="section journal">
          <div className="container">
            <Badge number="5">Ideas, observations & other things</Badge>
            <div className="section-heading">
              <h2>From the studio</h2>
              <p>
                A few things on our minds.
                <br />
                For the creatively curious.
              </p>
            </div>
            <div className="journal-grid">
              {articles.map((a, i) => (
                <button
                  className="journal-card"
                  key={a.title}
                  onClick={() => setArticle(i)}
                >
                  <div className={`journal-art ${a.art}`} aria-hidden="true">
                    {i === 0 ? (
                      <>
                        <div className="glass-orb" />
                        <span>FORM FOLLOWS FEELING.</span>
                      </>
                    ) : i === 1 ? (
                      <>
                        <span className="big-question">Why?</span>
                        <span>BETTER QUESTIONS. BETTER DESIGN.</span>
                      </>
                    ) : (
                      <>
                        <div className="orbit" />
                        <span>MAKE SPACE FOR WHAT MATTERS.</span>
                      </>
                    )}
                    <span className="journal-arrow">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                  <div className="article-meta">
                    <span>{a.category}</span>
                    <span>{a.read}</span>
                  </div>
                  <h3>{a.title}</h3>
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="faq" className="section faq">
          <div className="container two-column">
            <div>
              <Badge number="6">A few good questions</Badge>
              <h2>Good to know.</h2>
              <p className="section-intro">
                Still curious about something?
                <br />
                <a href="#connect" className="inline-link">
                  We’re an open book. Say hello <ArrowUpRight size={14} />
                </a>
              </p>
            </div>
            <div className="faq-list">
              {faqs.map(([q, a], i) => (
                <div className="faq-item" key={q}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-answer-${i}`}
                  >
                    <span>{q}</span>
                    {openFaq === i ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                  <p id={`faq-answer-${i}`} hidden={openFaq !== i}>
                    {a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="connect" className="section contact">
          <div className="container">
            <Badge number="7">Great things start with a conversation</Badge>
            <div className="contact-grid">
              <div>
                <h2>
                  Have a good
                  <br />
                  feeling about this?<span className="orange-dot">●</span>
                </h2>
                <p>
                  Tell us what you’re thinking.
                  <br />
                  Let’s see where we can take it.
                </p>
                <a className="email-link" href="mailto:hello@axion.studio">
                  hello@axion.studio <ArrowUpRight size={24} />
                </a>
                <span className="contact-location">
                  <Clock size={14} /> Based in London. Working everywhere.
                </span>
              </div>
              <form onSubmit={submit}>
                <div className="form-row">
                  <label>
                    Your name
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      placeholder="Alex Morgan"
                      maxLength={100}
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="alex@company.com"
                    />
                  </label>
                </div>
                <div className="form-row">
                  <label>
                    I’m interested in
                    <select name="service" defaultValue="" required>
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option>Brand strategy & identity</option>
                      <option>Website design & development</option>
                      <option>A complete brand experience</option>
                      <option>Ongoing creative partnership</option>
                    </select>
                  </label>
                  <label>
                    Project budget
                    <select name="budget" defaultValue="" required>
                      <option value="" disabled>
                        Select a range
                      </option>
                      <option>Under £5,000</option>
                      <option>£5,000–£15,000</option>
                      <option>£15,000–£30,000</option>
                      <option>£30,000+</option>
                      <option>Let’s discuss</option>
                    </select>
                  </label>
                </div>
                <label>
                  A little about your project
                  <textarea
                    name="message"
                    placeholder="The big idea, the challenge, the ambition…"
                    required
                    rows={3}
                    maxLength={5000}
                  />
                </label>
                <div className="form-bottom">
                  <span>Opens your email app with your project brief.</span>
                  <button className="roll-button dark" type="submit">
                    Let’s talk{" "}
                    <span className="button-arrow">
                      <ArrowUpRight size={17} />
                    </span>
                  </button>
                </div>
                {draft && (
                  <p className="form-status" role="status">
                    <Check size={16} /> Your brief is ready in your email app.
                    Send it from there, or email hello@axion.studio directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="container">
          <div className="footer-top">
            <a href="#top" className="footer-signature">
              <span className="logo">AX</span> Independent design.
              <br />
              Lasting impact.
            </a>
            <div className="footer-nav">
              {nav.map(([label, id]) => (
                <a href={`#${id}`} key={id}>
                  {label}
                </a>
              ))}
            </div>
            <a href="#top" className="back-top">
              Back to top <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="footer-wordmark" aria-label="Axion Studio">
            axion<span>®</span>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Axion Studio</span>
            <span>Thoughtfully made. With a little edge.</span>
            <LondonClock />
          </div>
        </div>
      </footer>
      {menu && (
        <Modal title="Navigation menu" onClose={() => setMenu(false)}>
          <div id="mobile-menu" className="mobile-menu">
            <LondonClock />
            <p className="eyebrow">Explore Axion</p>
            {nav.map(([label, id], i) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                <span>0{i + 1}</span>
                {label}
                <ArrowUpRight size={26} />
              </a>
            ))}
            <RollButton onClick={() => setMenu(false)}>
              Start a project
            </RollButton>
          </div>
        </Modal>
      )}
      {project !== null && (
        <Modal
          title={`${projects[project].name} case study`}
          onClose={() => setProject(null)}
        >
          <p className="eyebrow">Selected work / 0{project + 1}</p>
          <h2>{projects[project].name}</h2>
          <div className={`modal-project-media ${projects[project].className}`}>
            <ProjectVideo project={projects[project]} />
          </div>
          <p className="modal-description">{projects[project].detail}</p>
          <div className="tags">
            {projects[project].services.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <p className="project-disclaimer">
            Concept showcase · Project descriptions supplied in the creative
            brief.
          </p>
          <RollButton onClick={() => setProject(null)}>
            Create something like this
          </RollButton>
        </Modal>
      )}
      {article !== null && (
        <Modal title={articles[article].title} onClose={() => setArticle(null)}>
          <p className="eyebrow">
            {articles[article].category} / {articles[article].read}
          </p>
          <h2>{articles[article].title}</h2>
          <div className="article-body">
            {articles[article].body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <RollButton onClick={() => setArticle(null)}>
            Let’s talk about your brand
          </RollButton>
        </Modal>
      )}
    </>
  );
}
