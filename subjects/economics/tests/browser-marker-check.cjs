const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
const {readFile} = require('node:fs/promises');
const {chromium} = require('playwright');

(async () => {
  const root = process.cwd();
  const server = http.createServer(async (req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    res.setHeader('Content-Security-Policy', "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net blob:");
    if (pathname === '/') {res.writeHead(200, {'Content-Type':'text/html'}).end('<!doctype html>');return;}
    try {
      const file = path.join(root, pathname);
      res.writeHead(200, {'Content-Type':'text/javascript'}).end(await readFile(file));
    } catch {res.writeHead(404).end();}
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    page.on('console', message => {if (message.text().startsWith('MARKING TEST')) console.log(message.text());});
    await page.goto('http://127.0.0.1:' + server.address().port);
    const result = await page.evaluate(async () => {
      const marker = await import('/subjects/economics/economics-written-marker.mjs');
      const question = {
        marks:4, prompt:'Explain two reasons why a recession could worsen a government’s budget balance.',
        scheme:'Give 1 mark for each reason and 1 for its explanation, up to 4. Examples: rises in unemployment reduce income tax receipts; household spending falls, reducing sales tax receipts; unemployment benefit payments rise, increasing government expenditure.'
      };
      const tests = [
        ['wrong', 'A recession raises real GDP. Tax receipts rise and the budget improves.'],
        ['partial', 'As more people lose their jobs, the government receives less income tax.'],
        ['full', 'More people lose their jobs, so there are fewer workers paying income tax and income tax receipts fall. More jobless workers claim unemployment benefits, so government expenditure rises.']
      ];
      const scores = {};
      const report = text => console.log('MARKING TEST ' + text);
      await marker.prepare({backend:'wasm',label:'Chromium browser test',report});
      for (const [test, answer] of tests) {
        report('Starting ' + test);
        scores[test] = await marker.scoreWrittenAnswer(question, answer, report);
        report(test + ': ' + JSON.stringify(scores[test]));
      }
      await marker.unload();
      return scores;
    });
    assert.equal(result.wrong.score, 0, JSON.stringify(result.wrong));
    assert(result.partial.score >= 1 && result.partial.score < 4, JSON.stringify(result.partial));
    assert(result.full.score >= result.partial.score, JSON.stringify(result.full));
    console.log('Real Chromium marker returned zero, partial and higher marks: ' + Object.values(result).map(r=>r.score).join('/'));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => {console.error(error);process.exitCode = 1;});
