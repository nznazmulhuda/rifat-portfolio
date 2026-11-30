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

test("hero loops, pointer responds and animated overlays complete their exits", async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const gradient = page.locator(".glass-fallback");
  await expect(gradient).toHaveCSS("animation-iteration-count", "infinite");
  const before = await gradient.evaluate((e) => getComputedStyle(e).transform);
  await expect
    .poll(() => gradient.evaluate((e) => getComputedStyle(e).transform))
    .not.toBe(before);
  await expect(page.locator("body")).not.toContainText("\u2014");
  await expect(page).not.toHaveTitle(/\u2014/);
  const card = page.getByRole("button", {
    name: "View Freedom Fun USA case study",
    exact: true,
  });
  await card.scrollIntoViewIfNeeded();
  await expect(card.locator("..")).toHaveAttribute("data-reveal", "visible");
  if (info.project.name === "desktop") {
    const rect = await card.boundingBox();
    await page.mouse.move(
      rect!.x + rect!.width * 0.75,
      rect!.y + rect!.height * 0.3,
    );
    await expect
      .poll(() =>
        card.evaluate((e) =>
          (e as HTMLElement).style.getPropertyValue("--tilt-y"),
        ),
      )
      .not.toBe("");
    await page.mouse.move(1, 1);
    await expect
      .poll(() =>
        card.evaluate((e) =>
          (e as HTMLElement).style.getPropertyValue("--tilt-y"),
        ),
      )
      .toBe("");
  }
  await card.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).not.toContainText("\u2014");
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await dialog.getByRole("button", { name: "Close dialog" }).click();
  await expect(dialog).toHaveAttribute("data-closing", "true");
  await expect(dialog).toHaveCount(0);
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await expect(card).toBeFocused();
  if (info.project.name === "mobile") {
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveAttribute(
      "data-closing",
      "true",
    );
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
  const accordion = page.getByRole("button", { name: /Custom JavaScript/ });
  await accordion.click();
  await expect(page.locator("#service-3")).toBeVisible();
  await accordion.click();
  await expect(page.locator("#service-3")).toBeHidden();
  await expect(accordion).toHaveAttribute("aria-expanded", "false");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(gradient).toHaveCSS("animation-name", "none");
  await expect(page.locator(".hero-art canvas")).toHaveCount(0);
  await expect(page.locator('[data-reveal="pending"]')).toHaveCount(0);
});
