const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { chromium, webkit } = require('playwright');

const root = path.resolve(__dirname, '../../..');
const economics = '/subjects/economics/';
const fixture = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="${economics}site/photo-answer.css">
<textarea aria-label="Answer"></textarea><button id="open">Open photo answers</button>
<script src="${economics}site/photo-answer.js"></script>
<script>
  window.EconPractice = { async checkPhotoTranscript(pages) {
    document.body.dataset.checked = pages.length;
    return [];
  }};
  document.querySelector('#open').onclick = () =>
    window.EconPhotoAnswer.open(document.querySelector('textarea'));
</script>`;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.wasm': 'application/wasm', '.tar': 'application/x-tar' };

async function serve() {
  const server = http.createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    if (pathname === '/fixture') {
      response.writeHead(200, { 'Content-Type': 'text/html' }).end(fixture);
      return;
    }
    try {
      const file = path.join(root, pathname.endsWith('/') ? pathname + 'index.html' : pathname);
      response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' })
        .end(await fs.readFile(file));
    } catch { response.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return { server, origin: 'http://127.0.0.1:' + server.address().port };
}

async function makePhoto(output) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
    await page.setContent('<body style="background:white;margin:0"><canvas width="960" height="540"></canvas></body>');
    await page.locator('canvas').evaluate(canvas => {
      const context = canvas.getContext('2d');
      context.font = 'italic 45px serif';
      context.fillText('Opportunity cost is the next best', 60, 180);
      context.fillText('alternative forgone.', 60, 250);
    });
    await page.screenshot({ path: output });
  } finally { await browser.close(); }
}

async function verifyPhoto(browser, origin, png, camera = false) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  if (camera) await context.grantPermissions(['camera'], { origin });
  const page = await context.newPage();
  const network = [];
  const errors = [];
  page.on('request', request => network.push(request.url()));
  page.on('console', message => { if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text()); });
  await page.goto(origin + '/fixture');
  await page.getByRole('button', { name: 'Open photo answers' }).click();
  if (camera) {
    await page.getByRole('button', { name: 'Take photo' }).click();
    await page.waitForFunction(() => document.querySelector('video').srcObject?.active);
    await page.getByRole('button', { name: 'Capture page' }).click();
    assert.equal(await page.locator('video').evaluate(video => video.srcObject), null);
  } else {
    await page.locator('[data-upload-files]').setInputFiles(png);
  }
  await page.getByRole('img', { name: 'Handwritten page 1' }).waitFor();
  await page.getByRole('button', { name: 'Scan and check' }).click();
  const confirmed = page.getByRole('button', { name: 'Confirm transcript' });
  try { await confirmed.waitFor({ timeout: 120_000 }); }
  catch (error) {
    throw new Error((await page.locator('[data-scan-status]').textContent()) + '\n' + errors.join('\n'), { cause: error });
  }
  assert.equal(await page.locator('body').getAttribute('data-checked'), '1');
  assert.match(await page.getByLabel('Transcript').inputValue(), /opportunity cost is the next best\s+alternative forgone/i);
  await confirmed.click();
  assert.match(await page.getByLabel('Answer', { exact: true }).inputValue(), /opportunity cost/i);
  assert(network.some(url => url.endsWith('.wasm')), JSON.stringify(network));
  assert(network.every(url => url.startsWith(origin) || url.startsWith('blob:')), JSON.stringify(network));
  console.log('Passed ' + browser.browserType().name() + ' ' + (camera ? 'camera →' : 'file →') + ' OCR → confirmed answer');
  await context.close();
}

(async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'ecbiz-camera-'));
  const {server, origin} = await serve();
  const png = path.join(dir, 'answer.png');
  const y4m = path.join(dir, 'answer.y4m');
  try {
    await makePhoto(png);
    const ffmpeg = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-loop', '1', '-i', png, '-t', '1', '-r', '10', '-pix_fmt', 'yuv420p', y4m]);
    assert.equal(ffmpeg.status, 0, ffmpeg.stderr?.toString());
    const cameras = await chromium.launch({ args: ['--use-fake-ui-for-media-stream',
      '--use-fake-device-for-media-stream', '--use-file-for-fake-video-capture=' + y4m] });
    try { await verifyPhoto(cameras, origin, png, true); }
    finally { await cameras.close(); }
    const safari = await webkit.launch();
    try { await verifyPhoto(safari, origin, png); }
    finally { await safari.close(); }
  } finally {
    server.close();
    await fs.rm(dir, {recursive:true, force:true});
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
