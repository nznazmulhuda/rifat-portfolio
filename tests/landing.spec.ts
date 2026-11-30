import { test, expect } from "@playwright/test";

test("landing page renders every section without overflow or runtime errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "We craft digital experiences",
  );
  for (const id of [
    "studio",
    "projects",
    "services",
    "approach",
    "journal",
    "faq",
    "connect",
  ])
    await expect(page.locator(`#${id}`)).toBeAttached();
  for (const image of await page.locator("#studio img").all())
    await expect(image).toHaveJSProperty("complete", true);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: `test-results/${test.info().project.name}-hero.png`,
  });
  await page.screenshot({
    path: `test-results/${test.info().project.name}-full.png`,
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test("case studies, journal, accordions and email brief are usable", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "View Narrativ case study" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("heading", { name: "Narrativ", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await page
    .getByRole("button", { name: /A good website looks right/ })
    .click();
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(".article-body")).toContainText(
    "most effective websites",
  );
  await dialog.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Web design & development" }).click();
  await expect(page.locator("#service-2")).toBeVisible();
  await expect(page.locator("#service-0")).toBeHidden();
  await page
    .getByRole("button", { name: "Can we work together remotely?" })
    .click();
  await expect(page.locator("#faq-answer-1")).toBeVisible();
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Email address").fill("test@example.com");
  await page
    .getByLabel("I’m interested in")
    .selectOption("Website design & development");
  await page.getByLabel("Project budget").selectOption("Let’s discuss");
  await page
    .getByLabel("A little about your project")
    .fill("A considered portfolio for a new studio.");
  await page.getByRole("button", { name: "Let’s talk", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Your brief is ready");
});

test("navigation works and reduced motion preserves the experience", async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-art canvas")).toHaveCount(0);
  if (info.project.name === "mobile") {
    const toggle = page.getByRole("button", { name: "Menu", exact: true });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page
      .getByRole("dialog")
      .getByRole("link", { name: /Projects/ })
      .click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page).toHaveURL(/#projects$/);
    await expect(toggle).toBeFocused();
  } else {
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Projects", exact: true })
      .click();
    await expect(page).toHaveURL(/#projects$/);
  }
});
