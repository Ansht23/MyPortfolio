import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({page}, info) => {
  if (!info.title.includes("opening")) await page.addLocatorHandler(page.getByRole("button", {name: "Skip intro"}), async button => { await button.click(); });
});

test("opening shows the moon immediately, reveals the portfolio and replays on refresh", async ({page}) => {
  const errors: string[] = []; page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
  await page.goto("/");
  const opening=page.getByRole("dialog",{name:"Enter Ansh's portfolio"});
  await expect(opening).toBeVisible();
  await expect(page.getByRole("button",{name:"Enter portfolio",exact:true})).toBeFocused();
  await expect(page.locator(".hp-night-scene")).toHaveCSS("opacity", "1");
  await expect(page.locator(".hp-enter-button")).toHaveCSS("outline-style", "none");
  await page.keyboard.press("Enter");
  await expect(opening).toHaveAttribute("data-phase","flight");
  await expect(page.locator(".hp-flying-bat")).toHaveCount(18);

  await expect(page.locator(".hp-full-moon")).toBeVisible();
  await expect(opening).toBeHidden({timeout:5000});
  await expect(page.locator("h1")).toBeInViewport();
  await expect(page.locator("h1")).toBeFocused();
  await expect(page.locator("h1")).toHaveCSS("outline-style", "none");
  expect(await page.evaluate(()=>document.body.style.overflow)).not.toBe("hidden");
  await expect(page.locator(".hp-entry,video")).toHaveCount(0);
  await expect(page.getByRole("link",{name:/Resume/})).toHaveCount(2);
  await page.reload(); await expect(opening).toBeVisible(); expect(errors.filter(e => /hydrat|did not match/i.test(e))).toEqual([]);
});

test("opening supports touch, reduced motion and Escape", async ({browser})=>{
 const context=await browser.newContext({hasTouch:true,reducedMotion:"reduce"});
 const page=await context.newPage();
 for(const [width,height] of [[320,568],[390,844],[768,1024],[1024,768]]){
  await page.setViewportSize({width,height});
  if(page.url()!=="about:blank") await page.evaluate(()=>sessionStorage.clear());
  await page.goto("http://localhost:3005/");
  const enter=page.getByRole("button",{name:"Enter portfolio",exact:true});
  await expect(enter).toBeVisible();
  const bounds=await enter.boundingBox();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.x+bounds!.width).toBeLessThanOrEqual(width);
  await enter.tap();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.locator("h1")).toBeInViewport();
 }
 await page.evaluate(()=>sessionStorage.clear());
 await page.reload();
 await expect(page.getByRole("dialog")).toBeVisible();
 await page.keyboard.press("Escape");
 await expect(page.getByRole("dialog")).toBeHidden();
 await context.close();
});

test("homepage sections and project details work without canvas", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("ANSHTIWARI");
  await expect(
    page.getByRole("img", { name: "Portrait placeholder for Ansh Tiwari" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "See the work", exact: true }).click();
  await expect(page).toHaveURL(/#work/);
  await page.getByText("Under the hood", { exact: false }).first().click();
  await expect(
    page.getByText("Prices and discounts are validated on the server."),
  ).toBeVisible();
  await expect(page.locator('a[href*="canvas"]')).toHaveCount(0);
  expect((await page.request.get("/canvas")).status()).toBe(404);
});

test("photo stack cycles with keyboard and cursor depth responds to pointer", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Next photo", exact: true }).click();
  await expect(page.locator(".hp-photo-controls")).toContainText("Maison");
  await page.getByRole("button", { name: "Next photo", exact: true }).focus();
  await expect(page.locator(".hp-night-scene")).toHaveCSS("opacity", "1");
  await expect(page.locator(".hp-enter-button")).toHaveCSS("outline-style", "none");
  await page.keyboard.press("Enter");
  await expect(page.locator(".hp-photo-controls")).toContainText("Flowdesk");
  await page
    .getByRole("button", { name: "Previous photo", exact: true })
    .click();
  await expect(page.locator(".hp-photo-controls")).toContainText("Maison");
  await page.locator(".hp-hero").evaluate((e) => window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - 76, behavior: "instant" }));
  await page.mouse.move(400, 220);
  await expect(page.locator(".hp-cursor")).toHaveAttribute(
    "data-visible",
    "true",
  );
  await expect(page.locator(".hp-hero")).toHaveAttribute(
    "data-pointer",
    "true",
  );
  const before = await page.locator(".hp-depth-beam").getAttribute("style");
  await page.mouse.move(900, 500);
  await page.waitForTimeout(150);
  expect(await page.locator(".hp-depth-beam").getAttribute("style")).not.toBe(
    before,
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".hp-cursor")).toBeHidden();
  expect(
    await page
      .locator(".hp-depth-beam")
      .evaluate((e) => getComputedStyle(e).transform),
  ).toBe("none");
});
test("homepage responsive navigation, dark appearance, and accessibility", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const width of [1440, 1024, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    // Overflow clipping can hide oversized text without widening the document.
    for (const word of await page.locator("h1 span").all()) {
      const bounds = await word.evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const rect = range.getBoundingClientRect();
        return { left: rect.left, right: rect.right };
      });
      expect(bounds.left).toBeGreaterThanOrEqual(0);
      expect(bounds.right).toBeLessThanOrEqual(width);
    }
  }
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Skills", exact: true })
    .click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toHaveCount(0);
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(result.violations).toEqual([]);
  }
  expect(errors).toEqual([]);
});
