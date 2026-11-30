"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  Plus,
  Mail,
  MessageCircle,
  Download,
  Code2,
  Layers,
  Sparkles,
  Database,
  Workflow,
  Gauge,
  Crosshair,
  Braces,
  ChartNoAxesCombined,
} from "lucide-react";
import { AnimatedPanel } from "@/components/animated-panel";
import { StatCounter } from "@/components/stat-counter";
import { usePortfolioMotion } from "@/hooks/use-portfolio-motion";
import content from "@/data/portfolio.json";
import assetManifest from "@/data/assets.json";

const HeroShader = dynamic(() => import("@/components/hero-shader"), {
  ssr: false,
});
const assets: Record<string, string> = assetManifest;
const asset = (url: string) => assets[url];
const nav = [
  ["About", "about"],
  ["Work", "work"],
  ["Journey", "experience"],
  ["Contact", "cta"],
];
const serviceIcons = [Code2, Database, Sparkles, Braces, Workflow, Gauge];
const whyIcons = [Crosshair, Code2, Layers, ChartNoAxesCombined];
const processMarks = ["◎", "↗", "✳", "⌘", "↑"];
const socials = [
  { label: "LinkedIn", href: content.contact.linkedin, icon: LinkedinIcon },
  {
    label: "Email",
    href: `mailto:${content.contact.email}?subject=From%20portfolio`,
    icon: Mail,
  },
  { label: "WhatsApp", href: content.contact.whatsapp, icon: MessageCircle },
];

function RollButton({
  children,
  href = "#cta",
  dark = false,
  onClick,
}: {
  children: string;
  href?: string;
  dark?: boolean;
  onClick?: () => void;
}) {
  const external = href.startsWith("https:");
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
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
function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5.4 7.4a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.7 9h3.4v11H3.7V9Zm5.5 0h3.3v1.5h.1a3.6 3.6 0 0 1 3.2-1.8c3.4 0 4 2.2 4 5.1V20h-3.4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H9.2V9Z" />
    </svg>
  );
}
function SocialLinks() {
  return (
    <div className="social-links">
      {socials.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(href.startsWith("https:")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}
const ModalCloseContext = createContext<() => void>(() => {});
function MobileMenu() {
  const close = useContext(ModalCloseContext);
  return (
    <div id="mobile-menu" className="mobile-menu">
      <p className="availability">
        <i />
        {content.availability}
      </p>
      <p className="eyebrow">Rifat Hossain</p>
      {nav.map(([label, id], i) => (
        <a href={`#${id}`} key={id} onClick={close}>
          <span>0{i + 1}</span>
          {label}
          <ArrowUpRight size={26} />
        </a>
      ))}
      <RollButton dark href={content.contact.whatsapp} onClick={close}>
        Let’s Talk
      </RollButton>
    </div>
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
  const closing = useRef(false);
  const exitAnimation = useRef<Animation | null>(null);
  useEffect(() => {
    const element = ref.current;
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    element?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      exitAnimation.current?.cancel();
      document.body.style.overflow = previous;
      element?.close();
      requestAnimationFrame(() => trigger?.focus({ preventScroll: true }));
    };
  }, []);
  function close() {
    if (closing.current) return;
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    closing.current = true;
    element.dataset.closing = "true";
    const isMenu = title === "Navigation menu";
    const current = getComputedStyle(element);
    const animation = element.animate(
      [
        { opacity: current.opacity, transform: current.transform },
        {
          opacity: isMenu ? 1 : 0,
          transform: isMenu
            ? "translateY(110%) scale(1)"
            : "translateY(20px) scale(.975)",
        },
      ],
      {
        duration: isMenu ? 360 : 240,
        easing: "cubic-bezier(.4,0,.2,1)",
        fill: "forwards",
      },
    );
    exitAnimation.current = animation;
    animation.finished.then(onClose).catch(() => {});
  }
  return (
    <dialog
      ref={ref}
      className={`detail-modal ${title === "Navigation menu" ? "menu-dialog" : ""}`}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="modal-inner">
        <button
          className="close-button"
          aria-label="Close dialog"
          onClick={close}
        >
          <X size={20} />
        </button>
        <ModalCloseContext value={close}>{children}</ModalCloseContext>
      </div>
    </dialog>
  );
}

export default function Home() {
  usePortfolioMotion();
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [tab, setTab] = useState("Projects");
  const [service, setService] = useState(0);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const visibleProjects = content.projects.filter((p) => p.kind === tab);
  const project = selected === null ? null : content.projects[selected];
  const templateLink = project?.detail?.links.find(
    (l) => l.label === "Visit Template",
  );
  function switchTab(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? "Projects"
        : event.key === "End"
          ? "Templates"
          : tab === "Projects"
            ? "Templates"
            : "Projects";
    setTab(next);
    document.getElementById(`tab-${next.toLowerCase()}`)?.focus();
  }
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header id="hero" className="hero">
        <div className="hero-art" aria-hidden="true">
          <div className="glass-fallback" />
          {!reduced && <HeroShader />}
        </div>
        <div className="nav-wrap">
          <nav className="navigation" aria-label="Main navigation">
            <a className="brand" href="#hero" aria-label="Rifat Hossain home">
              <span className="logo">RH</span>
              <span>
                Rifat<span className="brand-dot">.</span>
              </span>
            </a>
            <div className="desktop-links">
              {nav.map(([label, id]) => (
                <a href={`#${id}`} key={id}>
                  {label}
                </a>
              ))}
            </div>
            <div className="nav-right">
              <span className="availability">
                <i />
                {content.availability}
              </span>
              <RollButton href={content.contact.whatsapp} dark>
                Let’s Talk
              </RollButton>
            </div>
            <button
              className="menu-toggle"
              aria-controls="mobile-menu"
              aria-expanded={menu}
              onClick={(e) => {
                e.currentTarget.focus();
                setMenu(true);
              }}
            >
              Menu <Menu size={16} />
            </button>
          </nav>
        </div>
        <div className="hero-content container">
          <p className="eyebrow">
            {content.name} - Webflow Developer & Frontend Engineer
          </p>
          <h1>
            Building high-performing
            <br className="hidden sm:block" /> websites that drive results.
          </h1>
          <p className="hero-description">{content.hero.description}</p>
          <div className="hero-actions">
            <RollButton href="#work">View My Work</RollButton>
            <RollButton dark href={content.contact.whatsapp}>
              Let’s Talk
            </RollButton>
          </div>
          <a className="scroll-cue" href="#work">
            <ArrowDown size={15} />
            <span>Explore my work</span>
          </a>
        </div>
      </header>
      <main id="main">
        <div className="hero-skills">
          <div className="container capability-grid">
            {content.hero.capabilities.map((c, i) => {
              const Icon = serviceIcons[i];
              return (
                <div key={c.title}>
                  <Icon size={19} />
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <section className="stats" aria-label="Career at a glance">
          <div className="container stats-grid">
            {content.stats.map((s) => (
              <div key={s.label}>
                <StatCounter value={s.value} />
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>
        <section id="work" className="section projects">
          <div className="container">
            <Badge number="1">{content.work.label}</Badge>
            <div className="section-heading">
              <h2 className="large-heading">
                Websites built
                <br />
                for performance.
              </h2>
              <p>{content.work.description}</p>
            </div>
            <div className="work-toolbar">
              <div
                className="work-tabs"
                role="tablist"
                aria-label="Work category"
              >
                {["Projects", "Templates"].map((t) => (
                  <button
                    key={t}
                    id={`tab-${t.toLowerCase()}`}
                    role="tab"
                    aria-selected={tab === t}
                    tabIndex={tab === t ? 0 : -1}
                    aria-controls={`panel-${t.toLowerCase()}`}
                    onKeyDown={switchTab}
                    onClick={() => setTab(t)}
                  >
                    {t}
                    <span>
                      {content.projects
                        .filter((p) => p.kind === t)
                        .length.toString()
                        .padStart(2, "0")}
                    </span>
                  </button>
                ))}
              </div>
              <span className="work-count">
                Selected work /{" "}
                {visibleProjects.length.toString().padStart(2, "0")}
              </span>
            </div>
            <div
              className="project-grid"
              key={tab}
              id={`panel-${tab.toLowerCase()}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.toLowerCase()}`}
              tabIndex={0}
            >
              {visibleProjects.map((p, i) => (
                <article key={p.name} className="project-card">
                  <button
                    className="project-media group"
                    onClick={(e) => {
                      e.currentTarget.focus();
                      setSelected(content.projects.indexOf(p));
                    }}
                    aria-label={`View ${p.name} case study`}
                  >
                    <Image
                      src={asset(p.image + "#preview")}
                      alt={`${p.name} website preview`}
                      width={1400}
                      height={1050}
                      sizes="(max-width: 767px) 100vw, 50vw"
                    />
                    <span className="project-link">
                      <span>View case study</span>
                      <ArrowUpRight size={15} />
                    </span>
                    <span className="project-index">
                      0{i + 1} /{" "}
                      {p.kind === "Templates" ? "TEMPLATE" : "SELECTED WORK"}
                    </span>
                  </button>
                  <p className="project-category">{p.category}</p>
                  <div className="project-meta">
                    <h3>{p.name}</h3>
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${p.name} live site`}
                    >
                      Live site <ArrowUpRight size={14} />
                    </a>
                  </div>
                  <p className="project-description">
                    {p.name.startsWith("Callium")
                      ? p.detail?.description
                      : p.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="services" className="section services">
          <div className="container">
            <Badge number="2">{content.services.label}</Badge>
            <div className="two-column">
              <div>
                <h2>
                  Solutions that go
                  <br />
                  beyond the canvas.
                </h2>
                <p className="section-intro">
                  {content.services.description.replace("Webfiow", "Webflow")}
                </p>
                <a
                  className="text-link"
                  href={content.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Let’s Talk <ArrowUpRight size={17} />
                </a>
                <div className="service-sculpture" aria-hidden="true">
                  <div />
                  <div />
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
              </div>
              <div className="service-list">
                {content.services.items.map((s, i) => {
                  const Icon = serviceIcons[i];
                  return (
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
                        <Plus size={19} className="accordion-toggle-icon" />
                      </button>
                      <AnimatedPanel id={`service-${i}`} open={service === i}>
                        <div className="service-body">
                          <Icon size={23} />
                          <p>{s.description}</p>
                        </div>
                      </AnimatedPanel>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        <section id="process" className="section approach">
          <div className="container">
            <Badge number="3">{content.process.label}</Badge>
            <div className="section-heading">
              <h2>
                From design to deployment,
                <br />I build with purpose.
              </h2>
              <p>{content.process.description}</p>
            </div>
            <div className="process-grid">
              {content.process.items.map((p, i) => (
                <article key={p.title}>
                  <div className={`process-mark mark-${i}`} aria-hidden="true">
                    {processMarks[i]}
                  </div>
                  <span className="process-number">0{i + 1} /</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="section about">
          <div className="container">
            <Badge number="4">{content.about.label}</Badge>
            <h2>
              Hi, I’m Rifat <span className="orange-star">✳</span>
              <br />
              Webflow Developer &<br className="hidden sm:block" /> Frontend
              Engineer.
            </h2>
            <div className="personal-about">
              <div className="portrait-wrap">
                <div className="portrait-art" aria-hidden="true" />
                <Image
                  src={asset(content.about.images[1])}
                  alt="Rifat Hossain working at his laptop"
                  width={558}
                  height={447}
                  sizes="(max-width: 767px) 100vw, 50vw"
                />
                <div className="portrait-caption">
                  <span>Rifat Hossain</span>
                  <span>Developer. Problem solver.</span>
                </div>
              </div>
              <div className="personal-about-copy">
                {content.about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <div className="about-actions">
                  <RollButton href={content.about.resumeUrl}>
                    Download Resume
                  </RollButton>
                  <SocialLinks />
                </div>
              </div>
            </div>
            <div className="studio-principles">
              <span>{content.hero.trustLabel}</span>
              <span>2+ years with Webflow</span>
              <span>3+ years of coding</span>
              <span>
                80+ projects contributed <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </section>
        <section id="why" className="section why">
          <div className="container">
            <Badge number="5">{content.why.label}</Badge>
            <div className="section-heading">
              <h2>
                More than a developer.
                <br />A problem solver.
              </h2>
              <p>{content.why.description}</p>
            </div>
            <div className="why-grid">
              {content.why.items.map((w, i) => {
                const Icon = whyIcons[i];
                return (
                  <article key={w.title}>
                    <div className="why-icon">
                      <Icon size={26} strokeWidth={1.4} />
                      <span>0{i + 1}</span>
                    </div>
                    <h3>{w.title}</h3>
                    <p>{w.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section id="experience" className="section journey">
          <div className="container two-column">
            <div className="journey-heading">
              <Badge number="6">{content.journey.label}</Badge>
              <h2>
                Experience that
                <br />
                drives excellence.
              </h2>
              <p className="section-intro">{content.journey.description}</p>
              <a
                className="text-link"
                href={content.about.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Resume <Download size={16} />
              </a>
            </div>
            <div className="timeline">
              {content.journey.items.map((j, i) => (
                <article key={j.organization} className="timeline-item">
                  <span className="timeline-point" />
                  <div className="timeline-top">
                    <span>{i < 4 ? "Experience" : "Education"}</span>
                    <time>{j.date}</time>
                  </div>
                  <h3>{j.title}</h3>
                  <p className="organization">{j.organization}</p>
                  <p className="timeline-description">{j.description}</p>
                  {j.tools.length > 0 && (
                    <div className="tags">
                      {j.tools.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="tech" className="section tech">
          <div className="container">
            <Badge number="7">{content.tech.label}</Badge>
            <div className="section-heading">
              <h2>
                The tools
                <br />
                behind my builds.
              </h2>
              <p>{content.tech.description}</p>
            </div>
            <div className="tech-grid">
              {content.tech.groups.map((g, i) => (
                <article key={g.title}>
                  <div className="tech-heading">
                    <span>0{i + 1}</span>
                    <h3>{g.title}</h3>
                  </div>
                  <ul>
                    {g.items.map((t) => (
                      <li key={t.name}>
                        <Image
                          src={asset(t.icon)}
                          alt=""
                          width={24}
                          height={24}
                        />
                        <span>{t.name}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="cta" className="section contact">
          <div className="container">
            <Badge number="8">Let’s Talk</Badge>
            <div className="personal-contact">
              <h2>
                Have a project
                <br />
                or opportunity?
                <br />
                <span>Let’s build something great.</span>
              </h2>
              <div>
                <p>{content.contact.description}</p>
                <div className="contact-actions">
                  <RollButton href={content.contact.whatsapp}>
                    Let’s Talk
                  </RollButton>
                  <a href="#work" className="text-link">
                    View My Work <ArrowUpRight size={16} />
                  </a>
                </div>
                <a
                  className="email-link"
                  href={`mailto:${content.contact.email}?subject=From%20Portfolio`}
                >
                  {content.contact.email}
                  <ArrowUpRight size={21} />
                </a>
                <SocialLinks />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="container">
          <div className="footer-top">
            <a className="footer-signature" href="#hero">
              <span className="logo">RH</span>
              <span>
                Rifat Hossain
                <br />
                Webflow Developer & Frontend Engineer
              </span>
            </a>
            <div className="footer-nav">
              {nav.map(([label, id]) => (
                <a href={`#${id}`} key={id}>
                  {label}
                </a>
              ))}
            </div>
            <a href="#hero" className="back-top">
              Back to top <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="footer-wordmark">
            RIFAT HOSSAIN<span className="wordmark-dot">.</span>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Rifat Hossain. All rights reserved.
            </span>
            <a
              href={`mailto:${content.contact.email}?subject=From%20Portfolio`}
            >
              {content.contact.email}
            </a>
            <SocialLinks />
          </div>
        </div>
      </footer>
      {menu && (
        <Modal title="Navigation menu" onClose={() => setMenu(false)}>
          <MobileMenu />
        </Modal>
      )}
      {project && (
        <Modal
          title={`${project.name} case study`}
          onClose={() => setSelected(null)}
        >
          <p className="eyebrow">{project.category}</p>
          <h2>{project.detail?.title || project.name}</h2>
          <p className="case-summary">
            {project.name.startsWith("Callium")
              ? project.detail?.description
              : project.description}
          </p>
          <div className="case-links">
            <RollButton dark href={project.liveUrl}>
              Visit live site
            </RollButton>
            {templateLink && (
              <a
                className="text-link"
                href={templateLink.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Template <ArrowUpRight size={16} />
              </a>
            )}
          </div>
          <Image
            className="case-preview"
            src={asset(project.image + "#preview")}
            alt={`${project.name} website design`}
            width={1400}
            height={1050}
            sizes="(max-width: 767px) 100vw, 740px"
          />
          <dl className="case-stats">
            {project.detail?.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="case-sections">
            {project.detail?.details.map((s) => (
              <section key={s.title}>
                <h3>{s.title}</h3>
                {s.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {s.tools.length > 0 && (
                  <div className="tags">
                    {s.tools.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
          <details className="full-project">
            <summary>
              Explore the full website preview <Plus size={17} />
            </summary>
            <Image
              src={asset(project.image)}
              alt={`${project.name} full website screenshot`}
              width={1400}
              height={4000}
              sizes="(max-width: 767px) 100vw, 740px"
              style={{ width: "100%", height: "auto" }}
            />
          </details>
          <RollButton href={content.contact.whatsapp}>Contact me</RollButton>
        </Modal>
      )}
    </>
  );
}
