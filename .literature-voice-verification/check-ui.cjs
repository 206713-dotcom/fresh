const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { performance } = require("node:perf_hooks");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join, extname } = require("node:path");
const root = process.env.SITE_ROOT;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };

(async () => {
  const server = createServer(async (req, res) => {
    try {
      const path = new URL(req.url, "http://localhost").pathname;
      const file = join(root, path.endsWith("/") ? path + "index.html" : path);
      const bytes = await readFile(file);
      res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
      res.end(bytes);
    } catch { res.writeHead(404).end(); }
  }).listen(8128, "127.0.0.1");
  const browser = await chromium.launch({ headless: true });
  try {
    await Promise.all([["hullabaloo", "Kulfi’s cravings"], ["midsummer", "Egeus brings a complaint"]].map(async ([id, nextShot]) => {
      const page = await browser.newPage({ viewport: { width: 375, height: 800 } });
      const errors = [];
      const mp3 = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("response", (response) => {
        if (response.url().endsWith(".mp3")) mp3.push([response.url(), response.status()]);
      });
      await page.goto(`http://127.0.0.1:8128/english-study-desk/#texts/${id}`, { waitUntil: "domcontentloaded" });
      const play = page.getByRole("button", { name: "Play video", exact: true });
      await play.waitFor({ timeout: 12000 });
      assert.equal(await page.locator("[data-voice]").count(), 0);
      const frame = await page.locator(".set-text-frame").evaluate((el) => {
        const canvas = el.querySelector("canvas");
        const rect = canvas.getBoundingClientRect();
        return { children: [...el.children].map((node) => node.tagName), text: el.textContent.trim(), width: rect.width, height: rect.height };
      });
      assert.deepEqual(frame.children, ["CANVAS"]);
      assert.equal(frame.text, "");
      assert.ok(Math.abs(frame.width / frame.height - 2) < .01);
      assert.equal(await page.locator("[data-frame-title]").count(), 0);
      const start = performance.now();
      await play.click();
      const pause = page.getByRole("button", { name: "Pause", exact: true });
      await pause.waitFor({ timeout: 6000 });
      const delay = Math.round(performance.now() - start);
      await page.locator('[data-shots] [aria-current="step"]').filter({ hasText: nextShot }).waitFor({ timeout: 32000 });
      assert.equal(await pause.isVisible(), true);
      assert.ok(mp3.some(([url, status]) => url.includes("/clear-voice/" + id + "-") && [200, 206].includes(status)));
      assert.deepEqual(errors, []);
      console.log(`${id}: started in ${delay} ms and crossed a shot boundary without stopping`);
    }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
