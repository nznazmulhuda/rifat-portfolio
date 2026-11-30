import { test, expect } from "@playwright/test";
import content from "../data/portfolio.json" with { type: "json" };

test("Rifat portfolio contains the migrated sections and no Axion-only sections", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page).toHaveTitle(/Rifat Hossain/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Building high-performing",
  );
  for (const id of [
    "work",
    "services",
    "process",
    "about",
    "why",
    "experience",
    "tech",
    "cta",
  ])
    await expect(page.locator(`#${id}`)).toBeAttached();
  await expect(page.locator("#journal,#faq,#connect,form")).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText("Axion");
  await expect(page.locator("body")).not.toContainText("Nova");
  await expect(page.locator(".stats-grid>div")).toHaveCount(4);
  await expect(page.locator(".service-item")).toHaveCount(6);
  await expect(page.locator(".process-grid>article")).toHaveCount(5);
  await expect(page.locator(".timeline-item")).toHaveCount(6);
  await expect(page.locator(".tech-grid>article")).toHaveCount(5);
  for (const item of content.journey.items)
    await expect(page.locator("#experience")).toContainText(item.organization);
  for (const paragraph of content.about.paragraphs)
    await expect(page.locator("#about")).toContainText(paragraph);
  await expect(
    page.getByRole("link", { name: "Download Resume", exact: true }).first(),
  ).toHaveAttribute("href", content.about.resumeUrl);
  await expect(page.locator("#cta .email-link")).toHaveAttribute(
    "href",
    `mailto:${content.contact.email}?subject=From%20Portfolio`,
  );
  await expect(page.locator("#cta .roll-button")).toHaveAttribute(
    "href",
    content.contact.whatsapp,
  );
  // Force lazy images through the viewport before checking them and capturing the page.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 40));
    }
    scrollTo({ top: 0, behavior: "instant" });
  });
  for (const img of await page.locator("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((i) => (i as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({ path: `test-results/${info.project.name}-hero.png` });
  await page.screenshot({
    path: `test-results/${info.project.name}-full.png`,
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test("all nine project and template case studies retain their content and links", async ({
  page,
}) => {
  await page.goto("/");
  for (const category of ["Projects", "Templates"]) {
    await page.getByRole("tab", { name: new RegExp(category) }).click();
    await expect(
      page.getByRole("tabpanel").locator(".project-card"),
    ).toHaveCount(category === "Projects" ? 6 : 3);
    for (const project of content.projects.filter((p) => p.kind === category)) {
      await page
        .getByRole("button", {
          name: `View ${project.name} case study`,
          exact: true,
        })
        .click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole("heading", { level: 2 })).toHaveText(
        project.detail!.title,
      );
      for (const section of project.detail!.details) {
        await expect(
          dialog.getByRole("heading", { name: section.title, exact: true }),
        ).toBeVisible();
        for (const paragraph of section.paragraphs)
          await expect(dialog).toContainText(paragraph);
      }
      await expect(
        dialog.getByRole("link", { name: "Visit live site", exact: true }),
      ).toHaveAttribute("href", project.liveUrl);
      const template = project.detail!.links.find(
        (l) => l.label === "Visit Template",
      );
      if (template)
        await expect(
          dialog.getByRole("link", { name: "Visit Template", exact: true }),
        ).toHaveAttribute("href", template.href);
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
    }
  }
});

test("mobile navigation, keyboard tabs, accordions and reduced motion work", async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-art canvas")).toHaveCount(0);
  if (info.project.name === "mobile") {
    const toggle = page.getByRole("button", { name: "Menu", exact: true });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("dialog").getByRole("link", { name: /Work/ }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page).toHaveURL(/#work$/);
    await expect(toggle).toBeFocused();
  } else {
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Work", exact: true })
      .click();
    await expect(page).toHaveURL(/#work$/);
  }
  await page.getByRole("tab", { name: /Projects/ }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /Templates/ })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.getByRole("tabpanel").locator(".project-card")).toHaveCount(
    3,
  );
  await page
    .getByRole("button", { name: "Custom JavaScript", exact: false })
    .click();
  await expect(page.locator("#service-3")).toBeVisible();
  await expect(page.locator("#service-0")).toBeHidden();
});
