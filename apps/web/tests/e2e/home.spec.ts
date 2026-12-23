import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Why do steel ships float?")).toBeVisible();
});
test("responsive dashboard and persistent theme", async ({ page }, info) => {
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.screenshot({path:info.outputPath("home.png"), fullPage:true});
  await page.getByRole("button", { name: "Toggle theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);
  for (const width of [320, 375, 768, 820, 900, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 860 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});
test("idea, draft persistence, edit and removal", async ({ page }) => {
  const topic = page.getByLabel("Video idea or script");
  await page.getByRole("button", { name: "Create video" }).click();
  await expect(page.getByText("Enter an idea or choose a suggestion.")).toBeVisible();
  await page.getByText("How ISRO launches satellites").click();
  await expect(topic).toHaveValue("How ISRO launches satellites");
  await expect(page.getByLabel("Duration")).toHaveValue("75");
  await topic.fill("How do stars shine?");
  await page.getByLabel("Language").selectOption("te-IN");
  await page.getByRole("button", { name: "Create video" }).click();
  await expect(page.getByRole("dialog")).toContainText("Draft saved");
  await page.reload();
  await page.getByText("How do stars shine?").click();
  await page.getByText("Edit draft").click();
  await expect(page.getByLabel("Language")).toHaveValue("te-IN");
  await topic.fill("Star formation");
  await page.getByText("Save draft").click();
  await page.getByText("Remove draft").click();
  await page.getByRole("button", { name: "Remove", exact: true }).click();
  await expect(page.getByText("Star formation")).toHaveCount(0);
  await expect(page.getByText("How do stars shine?")).toHaveCount(0);
});
test("search and dismiss with keyboard", async ({ page }) => {
  await page.keyboard.press("Control+k");
  const search = page.getByRole("searchbox");
  await expect(search).toBeFocused();
  await search.fill("planes");
  await expect(page.getByText("Why do steel ships float?")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.getByText("Why do steel ships float?")).toBeVisible();
});
