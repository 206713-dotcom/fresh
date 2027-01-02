async page => {
  const wait = ms => page.waitForTimeout(ms);
  const ids = [601, 604, 610, 611, 616, 643, 691, 706, 760, 784];
  const out = [];

  async function grabCase() {
    return page.evaluate(() => {
      const t = document.body.innerText;
      const stem = (t.split('Appendix 1')[0] || '').replace(/\s+/g, ' ').trim();
      const ap1 = (t.split('Appendix 1')[1] || '').split('Appendix 2')[0].replace(/\s+/g, ' ').trim();
      const a2 = (t.split('Appendix 2')[1] || '').split('Appendix 3')[0].replace(/\s+/g, ' ').trim();
      return {
        head: (t.match(/Case \d+ of [\d,]+/) || [''])[0],
        stem: stem.slice(-640),
        ap1: ap1.slice(-300),
        a2: a2.slice(0, 420)
      };
    });
  }
  async function grabQA() {
    return page.evaluate(() => {
      const t = document.body.innerText;
      const qm = t.match(/\n(1\(a\)[^\n]+)/);
      const i = t.indexOf('Model answer');
      const ans = i >= 0 ? t.slice(i, i + 1500).replace(/\s+/g, ' ').trim() : '';
      return { q: qm ? qm[1] : '', ans: ans.slice(0, 1100) };
    });
  }
  async function openQA() {
    const openDetails = () => page.evaluate(() => {
      document.querySelectorAll('details').forEach(d => {
        const s = d.querySelector('summary');
        if (s && /Model answer/i.test(s.textContent)) d.open = true;
      });
    });
    const visible = () => page.evaluate(() => [...document.querySelectorAll('details')].some(d => /Model answer/i.test(d.querySelector('summary')?.textContent || '') && d.getClientRects().length > 0));
    await openDetails();
    await wait(200);
    if (!(await visible())) {
      await page.evaluate(() => {
        const b = [...document.querySelectorAll('button')].find(x => /^Mark scheme$/i.test(x.textContent.trim()));
        if (b && b.getClientRects().length) b.click();
      });
      await wait(500);
      await openDetails();
      await wait(250);
    }
  }

  const input = page.locator('input[aria-label="Jump to case number"]').first();
  for (const id of ids) {
    /* ---- desktop ---- */
    await page.setViewportSize({ width: 1366, height: 900 });
    await input.fill(String(id));
    await page.locator('button', { hasText: /^Go$/ }).first().click();
    await wait(1400);
    await openQA();
    const dc = await grabCase();
    const dq = await grabQA();
    const desktop = { ...dc, ...dq };
    await page.screenshot({ path: '.playwright-cli/case' + id + '-desktop.png' });

    /* ---- phone ---- */
    await page.setViewportSize({ width: 390, height: 844 });
    await wait(700);
    const show = page.locator('button', { hasText: 'Show case' }).first();
    if (await show.count()) { await show.click().catch(() => {}); await wait(700); }
    const pc = await grabCase();
    const hide = page.locator('button', { hasText: 'Hide case' }).first();
    if (await hide.count()) { await hide.click().catch(() => {}); await wait(700); }
    await openQA();
    const pq = await grabQA();
    const phone = { ...pc, ...pq };
    await page.screenshot({ path: '.playwright-cli/case' + id + '-phone.png' });

    out.push({ id, desktop, phone });
  }
  await page.setViewportSize({ width: 1366, height: 900 });
  return JSON.stringify(out);
}
