const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { createServer } = require("node:http");
const { extname, join } = require("node:path");
const { chromium } = require("playwright");

const root = process.env.SITE_ROOT;
const port = 8134;
const contentType = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".mp4": "video/mp4", ".vtt": "text/vtt", ".webp": "image/webp" };

async function serve(req, res) {
  try {
    let path = new URL(req.url, "http://127.0.0.1:" + port).pathname;
    if (path.endsWith("/")) path += "index.html";
    const body = await fs.readFile(join(root, path));
    const type = contentType[extname(path)] || "application/octet-stream";
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
    if (range && type === "video/mp4") {
      const left = Number(range[1]), right = range[2] ? Number(range[2]) : body.length - 1;
      res.writeHead(206, {
        "Content-Type": type,
        "Content-Range": `bytes ${left}-${right}/${body.length}`,
        "Content-Length": right - left + 1,
        "Accept-Ranges": "bytes",
      });
      res.end(body.subarray(left, right + 1));
    } else {
      res.writeHead(200, { "Content-Type": type, "Content-Length": body.length });
      res.end(body);
    }
  } catch {
    res.writeHead(404).end();
  }
}

(async () => {
  const server = createServer(serve).listen(port, "127.0.0.1");
  const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--autoplay-policy=no-user-gesture-required"] });
  try {
    const page = await browser.newPage({ viewport: { width: 375, height: 800 } });
    const errors = [], failed = [], voices = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => {
      if (response.url().includes("/reference-videos/") && response.status() >= 400) failed.push(response.url());
    });
    await page.goto(`http://127.0.0.1:${port}/english-study-desk/#reference`, { waitUntil: "domcontentloaded" });
    const videos = page.locator(".reference-video-library video");
    await videos.first().waitFor();
    assert.equal(await videos.count(), 7);
    for (const video of await videos.all()) {
      const { key, count, start, end, duration, position, dimensions } = await video.evaluate(async (video) => {
        const wait = (event) => new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error("Timed out waiting for " + event)), 5000);
          video.addEventListener(event, () => {
            clearTimeout(timer);
            resolve();
          }, { once: true });
        });
        const track = video.querySelector("track");
        await Promise.race([
          video.play(),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timed out starting video")), 8500)),
        ]);
        if (track.readyState !== 2) {
          const loaded = new Promise((resolve, reject) => {
            const timeout = setTimeout(() => reject(new Error("Timed out loading captions")), 5500);
            track.addEventListener("load", () => { clearTimeout(timeout); resolve(); }, { once: true });
            track.addEventListener("error", () => { clearTimeout(timeout); reject(new Error("Could not load captions")); }, { once: true });
          });
          track.track.mode = "hidden";
          await loaded;
        }
        const cues = [...track.track.cues];
        const seeked = wait("seeked");
        video.currentTime = video.duration / 2;
        await seeked;
        video.pause();
        return {
          key: video.currentSrc.split("/").at(-1),
          count: cues.length, start: cues[0].startTime,
          end: cues.at(-1).endTime, duration: video.duration, position: video.currentTime,
          dimensions: [video.videoWidth, video.videoHeight],
        };
      }, null, { timeout: 11000 });
      assert.match(key, /\.mp4\?v=kokoro-2$/);
      assert.ok(count > 9 && start === 0 && Math.abs(end - duration) < .10);
      assert.ok(Math.abs(position - duration / 2) < .10);
      assert.ok(dimensions.every(value => value > 0));
      voices.push(key.split("?")[0]);
      console.log(key, count + " caption cues,", duration.toFixed(2) + "s, playback and seek passed");
    }
    assert.equal(new Set(voices).size, 7);
    await page.goto(`http://127.0.0.1:${port}/english-study-desk/#texts/hullabaloo`);
    await page.getByRole("button", { name: "Play video", exact: true }).waitFor();
    assert.deepEqual(failed, []);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
