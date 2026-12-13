import { test, expect } from "@playwright/test";

test("首页、导航、主题和静态页面", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Jankeize");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.screenshot({ path: info.outputPath("home.png"), fullPage: true });
  await page.keyboard.press("Tab");
  await expect(page.getByText("跳到正文")).toBeFocused();
  await page.getByRole("button", { name: "切换主题" }).click();
  await page.getByRole("button", { name: "深色" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.evaluate(async () =>
    Promise.all(
      [...document.images].map((img) => {
        img.loading = "eager";
        return img.decode();
      }),
    ),
  );
  await page.screenshot({ path: info.outputPath("night.png"), fullPage: true });
  await page.getByRole("button", { name: "切换主题" }).click();
  await page.getByRole("button", { name: "浅色" }).click();
  await expect(page.locator("html")).toHaveClass(/light/);
  for (const [name, url] of [
    ["项目", "/projects/"],
    ["关于", "/about/"],
    ["归档", "/archives/"],
    ["文章", "/blog/"],
    ["首页", "/"],
  ]) {
    if (info.project.name === "mobile")
      await page.getByRole("button", { name: "导航菜单" }).click();
    await page
      .getByRole("navigation", { name: "主导航" })
      .getByRole("link", { name, exact: true })
      .click();
    await expect(page).toHaveURL(new URL(url, page.url()).href);
    await expect(page.locator("main h1")).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      .toBe(true);
    await page.evaluate(async () =>
      Promise.all(
        [...document.images].map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      ),
    );
  }
  expect(errors).toEqual([]);
});

test("逐篇验证文章直达、刷新、目录和站点地图", async ({ page, request }) => {
  const map = await (await request.get("/sitemap.xml")).text();
  await page.goto("/blog/");
  const links = await page
    .locator("main .row")
    .evaluateAll((rows) => rows.map((a) => a.getAttribute("href")!));
  expect(links.length).toBeGreaterThan(0);
  for (const href of links) {
    expect(map).toContain("https://jankeize.github.io" + href + "<");
    expect((await page.goto(href))?.status()).toBe(200);
    await page.reload();
    await expect(page.locator("article h1")).toBeVisible();
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      "https://jankeize.github.io" + href,
    );
    await expect(page.locator("meta[name=description]")).toHaveAttribute("content", /.+/);
    const broken = await page
      .locator("aside a")
      .evaluateAll(
        (links) =>
          links.filter((link) => !document.getElementById(link.getAttribute("href")!.slice(1)))
            .length,
      );
    expect(broken).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
});

test("代码复制及自定义错误页面", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/blog/static-pages/");
  const pre = page.locator("pre.shiki").first();
  await expect(pre).toBeVisible();
  await page.getByRole("button", { name: "复制代码" }).first().click();
  await expect(page.getByText("已复制").first()).toBeVisible();
  // The Windows clipboard converts LF to CRLF.
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied.replaceAll("\r\n", "\n")).toBe(await pre.textContent());
  const res = await page.goto("/not-an-existing-post/");
  expect(res?.status()).toBe(404);
  await page.getByRole("link", { name: "返回首页" }).click();
  await expect(page.locator("main h1")).toContainText("Jankeize");
});
