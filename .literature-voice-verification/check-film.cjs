const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { extname, join } = require("node:path");
const root = process.env.SITE_ROOT;
const port = 8132;
const contentTypes = { ".html":"text/html", ".css":"text/css", ".js":"text/javascript" };
const base = "http://127.0.0.1:" + port;

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_EXE,
    args: ["--autoplay-policy=no-user-gesture-required"],
  });
  try {
    for (const id of ["hullabaloo", "midsummer"]) {
      const page = await browser.newPage({ viewport:{ width:375, height:800 } });
      await page.route(base + "/**", async (route) => {
        try {
          let path = new URL(route.request().url()).pathname;
          if (path.endsWith("/")) path += "index.html";
          const body = await fs.readFile(join(root, path));
          await route.fulfill({ status: 200, body, contentType: contentTypes[extname(path)] || "application/octet-stream" });
        } catch {
          await route.fulfill({ status: 404 });
        }
      });
      const errors = [];
      const packs = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("response", (response) => {
        if (/film-(?:dream|shahkot).*\.js/.test(response.url())) packs.push(response.status());
      });
      await page.goto(base + "/english-study-desk/#texts/" + id, { waitUntil:"domcontentloaded" });
      const play = page.getByRole("button", { name:"Play video", exact:true });
      await play.waitFor();
      const canvas = page.locator(".set-text-frame canvas");
      assert.equal(await canvas.count(), 1);
      assert.equal(await page.locator(".set-text-frame").innerText(), "");
      assert.equal(await page.locator(".set-text-frame > *").count(), 1);
      const movie = await page.evaluate(async (book) => {
        const drama = book === "midsummer";
        await new Promise((resolve) => {
          let refreshes = 0;
          setTextArt.preload(drama, () => { if (++refreshes === 2) resolve(); });
        });
        const surface = document.createElement("canvas");
        surface.width = 640;
        surface.height = 320;
        const start = performance.now();
        let count = 0;
        for (const [unit, shots] of Object.entries(setTextStoryboards[book])) {
          if (shots.length !== setTextDirection[book][unit].length) throw Error("Missing direction for " + unit);
          for (let i = 0; i < shots.length; i++) {
            setTextArt.paint(surface, drama, 0, .1, unit, i, .05);
            const opening = surface.toDataURL();
            setTextArt.paint(surface, drama, 4, .76, unit, i, .82);
            if (opening === surface.toDataURL()) throw Error("No motion for " + unit + " shot " + i);
            count++;
          }
        }
        return { count, milliseconds: Math.round(performance.now() - start) };
      }, id);
      assert.equal(movie.count, id === "hullabaloo" ? 100 : 36);
      assert.deepEqual(packs, [200, 200]);
      const book = id === "hullabaloo" ? ["6", 2] : ["3.1", 1];
      if (process.env.FRAME_OUTPUT) {
        const png = await page.evaluate(([key, index, drama]) => {
          const surface = document.createElement("canvas");
          surface.width = 960;
          surface.height = 480;
          setTextArt.paint(surface, drama, 6, .70, key, index, .76);
          return surface.toDataURL("image/png").split(",")[1];
        }, [...book, id === "midsummer"]);
        await fs.writeFile(join(process.env.FRAME_OUTPUT, id + ".png"), Buffer.from(png, "base64"));
      }
      const start = performance.now();
      await play.click();
      const pause = page.getByRole("button", { name:"Pause", exact:true });
      await pause.waitFor({ timeout:8000 });
      const delay = Math.round(performance.now() - start);
      const secondShot = page.locator('[data-shots] button').nth(1);
      await secondShot.click();
      await page.waitForFunction(() => document.querySelectorAll("[data-shots] button")[1].getAttribute("aria-current") === "step");
      assert.equal(await pause.isVisible(), true);
      await pause.click();
      await page.emulateMedia({ reducedMotion:"reduce" });
      const replay = page.locator("[data-replay]");
      await replay.click();
      await pause.waitFor({ timeout:8000 });
      const still = await canvas.evaluate(el => el.toDataURL());
      await page.waitForTimeout(350);
      assert.equal(await canvas.evaluate(el => el.toDataURL()), still, "Reduced motion should hold the current shot still");
      assert.deepEqual(errors, []);
      console.log(book[0], id, movie, "audio start (ms)", delay, "seek and reduced motion passed");
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
