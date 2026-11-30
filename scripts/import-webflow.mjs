// Import content only; never execute or reuse Webflow scripts or layout styles.
// Usage: node scripts/import-webflow.mjs /path/to/downloaded-homepage.html
import fs from "node:fs";
import { chromium } from "playwright-core";
const input = process.argv[2];
if (!input) throw new Error("Pass the saved Webflow homepage HTML path.");
const browser = await chromium.launch({ channel: "chromium" });
const page = await browser.newPage();
try {
  const content = await page.evaluate(
    (html) => {
      const d = new DOMParser().parseFromString(html, "text/html");
      const text = (e) => {
        if (!e) return "";
        const c = e.cloneNode(true);
        c.querySelectorAll("br").forEach((b) => b.replaceWith(" "));
        return c.textContent
          .replace(/\u2014/g, " - ")
          .replace(/\s+/g, " ")
          .trim();
      };
      const sections = [...d.querySelectorAll("section")];
      const intro = (s) => ({
        label: text(s.querySelector(".heading-tag")),
        title: text(s.querySelector("h2")),
        description: text(s.querySelector(".heading-wrapper > .gray-text")),
      });
      const cards = (s) =>
        [...s.querySelectorAll(".card")].map((c) => ({
          title: text(c.querySelector("h3")),
          description: text(c.querySelector("p")),
        }));
      const modals = [
        ...d.querySelectorAll(".projects-porp-up-cards_wrapper"),
      ].map((m) => ({
        title: text(m.querySelector("h2")),
        category: text(m.querySelector(".heading-tag")),
        description: text(m.querySelector(".case-para")),
        links: [...m.querySelectorAll("a[href]")].map((a) => ({
          label: text(a),
          href: a.getAttribute("href"),
        })),
        stats: [...m.querySelectorAll(".pop-up-stat .stat_texts")].map((s) => ({
          label: text(s.querySelector(".gray-text")),
          value: text(s.querySelector(".stat_header")),
        })),
        details: [...m.querySelectorAll(".card.small")]
          .filter((c) =>
            [
              "Overview",
              "My Role",
              "The Challenge",
              "The Solution",
              "Technology Used",
              "Outcome",
            ].includes(text(c.querySelector("h3"))),
          )
          .map((c) => ({
            title: text(c.querySelector("h3")),
            paragraphs: [...c.querySelectorAll(".card-texts p")].map(text),
            tools: [...c.querySelectorAll(".tools")].map(text),
          })),
        images: [
          ...m.querySelectorAll("img:not(.bg-border):not(.tools_icon)"),
        ].map((i) => i.getAttribute("src")),
      }));
      const projects = [...d.querySelectorAll("#work .work-card")].map((c) => {
        const name = text(c.querySelector("h3"));
        const detail = modals.find(
          (m) => m.title === name || m.title.startsWith(name + " -"),
        );
        return {
          name,
          category: text(c.querySelector(".work-card_tag")),
          description: text(c.querySelector(".work-card_texts .gray-text")),
          kind: c.closest(".w-tab-pane")?.getAttribute("data-w-tab"),
          image: c.querySelector(".work-list_img")?.getAttribute("src"),
          liveUrl:
            detail?.links.find((l) => /live site/i.test(l.label))?.href ||
            c.querySelector('a[target="_blank"]')?.getAttribute("href"),
          detail: detail || null,
        };
      });
      const about = d.querySelector("#about");
      return {
        source: "https://rhr-portfolio.webflow.io/",
        name: "Rifat Hossain",
        shortName: "Rifat",
        role: text(about.querySelector(".about-text_headings .text")),
        availability: text(d.querySelector(".available-badge")),
        hero: {
          portrait: d.querySelector(".hero-image")?.getAttribute("src"),
          title: text(d.querySelector("h1")),
          description: text(d.querySelector(".hero-texts p")),
          trustLabel: text(d.querySelector(".hero-logos_wrapper .gray-text")),
          logos: [...d.querySelectorAll(".hero-logos img")].map((i) =>
            i.getAttribute("src"),
          ),
          capabilities: [...d.querySelectorAll(".hero-card_texts")].map(
            (c) => ({
              title: text(c.firstElementChild),
              description: text(c.lastElementChild),
            }),
          ),
        },
        stats: [...sections[1].querySelectorAll(".stat_texts")].map((s) => ({
          value: text(s.querySelector(".stat_header")),
          label: text(s.querySelector(".gray-text")),
        })),
        work: intro(sections[2]),
        projects,
        services: { ...intro(sections[3]), items: cards(sections[3]) },
        process: {
          ...intro(sections[4]),
          hiddenInSource: true,
          items: [...sections[4].querySelectorAll(".process")].map((c) => ({
            title: text(c.querySelector(".texts .text")),
            description: text(c.querySelector(".texts .gray-text")),
          })),
        },
        about: {
          label: text(about.querySelector(".heading-tag")),
          title: text(about.querySelector("h2")),
          paragraphs: about
            .querySelector(".about-details_texts")
            .innerHTML.split(/<br\s*\/?>(?:\s*<br\s*\/?>)?/i)
            .map((s) => {
              const div = d.createElement("div");
              div.innerHTML = s;
              return text(div);
            })
            .filter(Boolean),
          images: [...about.querySelectorAll("img:not(.bg-border)")].map((i) =>
            i.getAttribute("src"),
          ),
          resumeUrl: about
            .querySelector("a[primary-button]")
            ?.getAttribute("href"),
          socials: [...about.querySelectorAll(".social-link")].map((a) =>
            a.getAttribute("href"),
          ),
        },
        why: { ...intro(sections[6]), items: cards(sections[6]) },
        journey: {
          ...intro(sections[7]),
          items: [...sections[7].querySelectorAll(".experience-texts")].map(
            (e) => ({
              title: text(e.querySelector("h3")),
              organization: text(
                e.querySelector(".experience-text_wrapper .weight-bold"),
              ),
              date: text(
                e.querySelector(
                  ".experience-text_wrapper .text-size-normal:last-child",
                ),
              ),
              description: text(e.querySelector("p")),
              tools: text(e.querySelector(":scope > .text-gradiant"))
                .split(" · ")
                .filter(Boolean),
            }),
          ),
        },
        testimonials: {
          ...intro(sections[8]),
          hiddenInSource: true,
          items: [...sections[8].querySelectorAll(".client-card")].map((c) => ({
            quote: text(c.querySelector("p")),
            name: text(c.querySelector(".client-name")),
            role: text(c.querySelector(".client-name_texts > div:last-child")),
          })),
        },
        tech: {
          ...intro(sections[9]),
          groups: [...sections[9].querySelectorAll(".card")].map((c) => ({
            title: text(c.querySelector("h3")),
            items: [...c.querySelectorAll(".tools")].map((t) => ({
              name: text(t),
              icon: t.querySelector("img")?.getAttribute("src"),
            })),
          })),
        },
        contact: {
          title: text(sections[10].querySelector("h2")),
          description: text(sections[10].querySelector(".cta-texts .gray")),
          whatsapp: "https://wa.me/8801785548761",
          email: "rifatrabby78@gmail.com",
          linkedin: "https://www.linkedin.com/in/rifat-rabbi/",
        },
      };
    },
    fs.readFileSync(input, "utf8"),
  );
  fs.writeFileSync(
    "data/portfolio.json",
    JSON.stringify(content, null, 2) + "\n",
  );
  console.log(
    JSON.stringify(
      {
        projects: content.projects.map((p) => ({
          name: p.name,
          detail: !!p.detail,
          sections: p.detail?.details.map((d) => d.title),
          images: p.detail?.images,
        })),
        about: content.about,
        journey: content.journey,
        tech: content.tech,
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
