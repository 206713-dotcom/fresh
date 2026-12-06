const assert = require('node:assert/strict');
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
const csp = "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net blob: https://gc.zgo.at";
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.wasm': 'application/wasm', '.onnx': 'application/octet-stream' };

async function serve() {
  const server = http.createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    response.setHeader('Content-Security-Policy', csp);
    if (pathname === '/fixture') {
      response.writeHead(200, { 'Content-Type': 'text/html' }).end(fixture);
      return;
    }
    try {
      const file = path.join(root, pathname.endsWith('/') ? pathname + 'index.html' : pathname);
      const content = await fs.readFile(file);
      response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' }).end(content);
    } catch { response.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return { server, origin: 'http://127.0.0.1:' + server.address().port };
}

async function makePhoto(output, videoFile) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
    await page.setContent('<body style="background:white;margin:0"><canvas width="960" height="540"></canvas></body>');
    const luma = await page.locator('canvas').evaluate(canvas => {
      const context = canvas.getContext('2d');
      context.fillStyle = 'white';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = 'black';
      context.font = 'italic 45px serif';
      context.fillText('Opportunity cost is the next best', 60, 180);
      context.fillText('alternative forgone.', 60, 250);
      const rgba = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const rows = [];
      for (let y = 0; y < canvas.height; y++) {
        let row = '';
        for (let x = 0; x < canvas.width; x++) {
          row += String.fromCharCode(Math.round(16 + rgba[(y * canvas.width + x) * 4] * 219 / 255));
        }
        rows.push(row);
      }
      return btoa(rows.join(''));
    });
    await page.screenshot({ path: output });
    const frame = Buffer.concat([Buffer.from('FRAME\n'), Buffer.from(luma, 'base64'), Buffer.alloc(960 * 540 / 2, 128)]);
    await fs.writeFile(videoFile, Buffer.concat([Buffer.from('YUV4MPEG2 W960 H540 F10:1 Ip A1:1 C420\n'), frame, frame, frame]));
  } finally { await browser.close(); }
}

async function verifyPhoto(browser, origin, png, camera = false, live = false) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  if (camera) await context.grantPermissions(['camera'], { origin });
  const page = await context.newPage();
  const network = [];
  const errors = [];
  page.on('console', message => { if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text()); });
  if (live) {
    await page.goto(origin + economics + 'index.html#practice/question/0455-C01-P2-M02-0002');
    await page.getByRole('button', { name: 'Use handwritten photo' }).waitFor();
    await page.evaluate(() => {
      window.EconPractice.checkPhotoTranscript = async pages => {
        document.body.dataset.checked = pages.length;
        return [];
      };
    });
  } else {
    await page.goto(origin + '/fixture');
  }
  page.on('request', request => network.push(request.url()));
  await page.getByRole('button', { name: live ? 'Use handwritten photo' : 'Open photo answers' }).click();
  if (camera) {
    await page.getByRole('button', { name: 'Take photo' }).click();
    await page.waitForFunction(() => document.querySelector('video').srcObject?.active);
    await page.getByRole('button', { name: 'Capture page' }).click();
    await page.waitForFunction(() => document.querySelector('video').srcObject === null);
  } else {
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Choose photos' }).click();
    await (await chooser).setFiles(png);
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
  assert.match(await page.getByLabel(live ? 'Your answer' : 'Answer', { exact: true }).inputValue(), /opportunity cost/i);
  assert(network.some(url => url.endsWith('.wasm')), JSON.stringify(network));
  const ocrRequests = network.filter(url => /PaddleOCR|\/site\/ocr\/|\.wasm|\.tar/i.test(url));
  assert(ocrRequests.every(url => url.startsWith(origin)), JSON.stringify(ocrRequests));
  console.log('Passed ' + browser.browserType().name() + ' ' + (camera ? 'camera →' : 'file →') + ' OCR → confirmed answer');
  await context.close();
}

async function verifyModelUI(browser, origin) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (['error', 'warning'].includes(message.type())) errors.push(message.text());
  });
  await page.route('**/*', route => route.request().url().startsWith(origin)
    ? route.continue() : route.abort());
  const id = '0455-C01-P2-M02-0002';
  const response = await page.goto(origin + economics + 'index.html#practice/question/' + id);
  assert.equal(response.status(), 200);
  const card = page.locator('[data-wq="' + id + '"]');
  await card.getByRole('textbox', { name: 'Your answer' }).fill('a');
  await card.getByRole('button', { name: 'Mark without AI' }).click();
  await card.getByRole('button', { name: 'Generate model answer' }).click();
  const result = card.locator('details[open]').filter({ hasText: 'Model answer' });
  try { await result.waitFor({timeout: 15000}); }
  catch (error) {
    throw new Error((await card.innerText()) + '\n' + errors.join('\n'), {cause:error});
  }
  assert.match(await result.textContent(), /people continue to desire more goods and services/i);
  await page.close();
  console.log('Passed Economics Practice → mark → model answer without a local AI download');
}

async function verifyLocalAI(browser, origin) {
  const page = await browser.newPage();
  page.on('console', message => {
    if (message.text().startsWith('ECBIZ TEST')) console.log(message.text());
  });
  await page.goto(origin + '/fixture');
  const result = await page.evaluate(async base => {
    const status = text => console.log('ECBIZ TEST ' + text);
    const { Wllama } = await import('https://cdn.jsdelivr.net/npm/@wllama/wllama@3.13.0/esm/index.js');
    const complete = Wllama.prototype.createChatCompletion;
    Wllama.prototype.createChatCompletion = async function (options) {
      const reply = await complete.call(this, options);
      status('Synthetic test output ' + JSON.stringify(reply.choices?.[0]?.message?.content));
      return reply;
    };
    const marker = await import(base + 'economics-written-marker.mjs?v=worked-answers-2');
    await marker.prepare({backend:'wasm', label:'Chromium browser test', report:status});
    try {
      const flags = await marker.checkPhotoTranscript([[{text:'Sales increased by 1O%.',score:.65}]],
        status, new AbortController().signal);
      const response = await marker.generateModelAnswer({
        id: '0455-C01-P2-M02-0002', marks:2, prompt:'Define unlimited wants. [2]',
        scheme:'Maximum 2 marks. Credit the specific components below.\n• People desire many goods and services (1); Satisfying some wants leads to further wants (1).'
      }, status);
      return {flags, response};
    } finally { await marker.unload(); }
  }, origin + economics);
  assert(Array.isArray(result.flags));
  assert.match(result.response?.modelResponse ?? '', /wants|desire/i);
  assert.equal(result.response.modelResponseGenerated, true, JSON.stringify(result.response));
  await page.close();
  console.log('Passed local WASM AI → transcript check → model answer with actual Economics weights');
}

(async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'ecbiz-camera-'));
  const {server, origin: localOrigin} = await serve();
  const origin = process.env.ECON_VERIFY_LIVE_ORIGIN || localOrigin;
  const live = origin !== localOrigin;
  const png = path.join(dir, 'answer.png');
  const y4m = path.join(dir, 'answer.y4m');
  try {
    if (process.env.ECON_VERIFY_LOCAL_AI === 'only') {
      const browser = await chromium.launch();
      try { await verifyLocalAI(browser, origin); }
      finally { await browser.close(); }
      return;
    }
    await makePhoto(png, y4m);
    const cameras = await chromium.launch({ args: ['--use-fake-ui-for-media-stream',
      '--use-fake-device-for-media-stream', '--use-file-for-fake-video-capture=' + y4m] });
    try {
      await verifyPhoto(cameras, origin, png, true, live);
      await verifyModelUI(cameras, origin);
    }
    finally { await cameras.close(); }
    const safari = await webkit.launch();
    try { await verifyPhoto(safari, origin, png, false, live); }
    finally { await safari.close(); }
    if (!live && process.env.ECON_VERIFY_LOCAL_AI === '1') {
      const browser = await chromium.launch();
      try { await verifyLocalAI(browser, origin); }
      finally { await browser.close(); }
    }
  } finally {
    server.close();
    await fs.rm(dir, {recursive:true, force:true});
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
