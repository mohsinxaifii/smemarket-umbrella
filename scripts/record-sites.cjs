// Record a scripted visit to one of our live sites as a constant-fps VP8 webm (hero showcase on /webstudio).
// Usage: PW=<path to playwright-core> node scripts/record-sites.cjs <site> desk|phone
// Needs Playwright's chromium + ffmpeg in ~/.cache/ms-playwright. Output: $OUT/<desk|phone>-<site>.webm
const { chromium } = require(process.env.PW || 'playwright-core');
const { spawn } = require('child_process');
const FFMPEG = process.env.HOME + '/.cache/ms-playwright/ffmpeg-1011/ffmpeg-linux';
const OUT = process.env.OUT || require('os').tmpdir();
const SITES = {
  nicheme: 'https://nicheme.com/', bikaneri: 'https://thebikanerikitchen.com/', kachori: 'https://kachoristory.com/',
  solethreads: 'https://solethreads.com/', rasayanam: 'https://rasayanam.in/', trost: 'https://thetrost.com/',
};
const [, , key, kind] = process.argv; // kind: desk | phone
const FPS = 25;
const CURSOR = `(() => { const c = document.createElement('div'); c.id='__cur';
  c.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 2l15 10.5-6.6 1.2 3.9 7.3-2.7 1.4-3.9-7.4L4 19.5z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  Object.assign(c.style,{position:'fixed',left:'0',top:'0',zIndex:2147483647,pointerEvents:'none',transform:'translate(-100px,-100px)',transition:'transform .03s linear',filter:'drop-shadow(0 2px 3px rgba(0,0,0,.35))'});
  document.documentElement.appendChild(c);
  addEventListener('mousemove', e => { c.style.transform = 'translate('+(e.clientX-3)+'px,'+(e.clientY-2)+'px)'; }, true);
  addEventListener('touchstart', e => { }, true); })()`;
const TAP = `(x,y) => { const d=document.createElement('div'); Object.assign(d.style,{position:'fixed',left:(x-18)+'px',top:(y-18)+'px',width:'36px',height:'36px',borderRadius:'50%',background:'rgba(255,255,255,.55)',border:'2px solid rgba(0,0,0,.25)',zIndex:2147483647,pointerEvents:'none',transition:'all .45s ease-out'}); document.documentElement.appendChild(d); requestAnimationFrame(()=>{d.style.transform='scale(1.6)';d.style.opacity='0'}); setTimeout(()=>d.remove(),600); }`;

(async () => {
  const desk = kind === 'desk';
  const vw = desk ? 1440 : 390, vh = desk ? 810 : 844;
  const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome',
    args: ['--disable-ipv6', '--host-resolver-rules=MAP zinara.in 23.227.38.65', '--hide-scrollbars'] });
  const ctx = await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: desk ? 1 : 2, isMobile: !desk, hasTouch: !desk,
    userAgent: desk ? undefined : 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
  const p = await ctx.newPage();
  // retry until the real site is up, never record a browser error page
  for (let tries = 0; ; tries++) {
    await p.goto(SITES[key], { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
    const bad = await p.evaluate(() => location.protocol === 'chrome-error:' || /can.t be reached|ERR_/i.test(document.body?.innerText.slice(0, 400) || '')).catch(() => true);
    if (!bad) break;
    if (tries >= 4) throw new Error(key + ': site would not load');
    await p.waitForTimeout(3000);
  }
  await p.waitForTimeout(2500);
  // close cookie bars and popups, without touching the page itself
  for (const t of [/reject non-essential/i, /decline/i, /^close$/i, /no thanks/i, /^×$/, /dismiss/i]) {
    const el = p.getByRole('button', { name: t }).first();
    if (await el.isVisible().catch(() => false)) await el.click({ timeout: 2000 }).catch(() => {});
  }
  await p.keyboard.press('Escape').catch(() => {});
  await p.evaluate(() => { for (const el of document.querySelectorAll('body *')) { const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    if (cs.position === 'fixed' && r.width >= innerWidth * 0.9 && r.height >= innerHeight * 0.9 && el.id !== '__cur') el.remove();
    if (cs.position === 'fixed' && r.top > innerHeight * 0.55 && r.height < innerHeight * 0.45 && /cookie|consent|privacy|newsletter|popup|klaviyo/i.test(el.className + el.id + el.innerText.slice(0, 200))) el.remove(); }
    document.body.style.overflow = 'auto'; document.documentElement.style.overflow = 'auto'; });
  await p.evaluate(() => scrollTo(0, 0));
  if (desk) await p.evaluate(CURSOR);
  await p.waitForTimeout(800);

  // screencast
  const cdp = await ctx.newCDPSession(p);
  const frames = [];
  cdp.on('Page.screencastFrame', async (f) => { frames.push({ t: f.metadata.timestamp, d: Buffer.from(f.data, 'base64') }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: desk ? 1440 : 780, maxHeight: desk ? 810 : 1688, everyNthFrame: 1 });

  const mouse = { x: vw * 0.55, y: vh * 0.6 };
  const glide = async (x, y, ms = 700) => { const n = Math.max(8, Math.round(ms / 30)); const sx = mouse.x, sy = mouse.y;
    for (let i = 1; i <= n; i++) { const k = i / n, e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; await p.mouse.move(sx + (x - sx) * e, sy + (y - sy) * e); await p.waitForTimeout(ms / n); }
    mouse.x = x; mouse.y = y; };
  const scroll = async (px, ms) => { const n = Math.round(ms / 40); for (let i = 0; i < n; i++) {
      if (desk) await p.mouse.wheel(0, px / n); else await p.evaluate(d => scrollBy(0, d), px / n); await p.waitForTimeout(40); } };
  // hover the visible clickable things in view, one or two at a time
  const targets = async () => p.evaluate(() => { const out = []; for (const el of document.querySelectorAll('a, button, [role=button], .product-card, .card')) {
      const r = el.getBoundingClientRect(); if (r.width < 60 || r.height < 24 || r.top < 90 || r.bottom > innerHeight - 30 || r.left < 0 || r.right > innerWidth) continue;
      if (getComputedStyle(el).visibility === 'hidden') continue; out.push({ x: r.left + r.width / 2, y: r.top + r.height / 2, a: r.width * r.height }); }
    out.sort((a, b) => b.a - a.a); return out.slice(0, 6); });

  await p.waitForTimeout(900);
  if (desk) await glide(vw * 0.5, vh * 0.55, 600);
  for (let step = 0; step < 4; step++) {
    if (desk) { const ts = await targets(); const pick = ts.filter((_, i) => i % 2 === step % 2).slice(0, 2);
      for (const t of pick.slice(0, step === 0 ? 2 : 1)) { await glide(t.x, t.y, 600); await p.waitForTimeout(500); } }
    else { await p.evaluate(`(${TAP})(${Math.round(vw * (0.35 + 0.3 * (step % 2)))}, ${Math.round(vh * 0.55)})`); await p.waitForTimeout(500); }
    await scroll(desk ? 680 : 600, 1000);
    await p.waitForTimeout(450);
  }
  // glide back to the top so the loop is seamless
  await scroll(-99999 / 40 > 0 ? 0 : -(await p.evaluate(() => scrollY)), 1400);
  await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await p.waitForTimeout(900);
  await cdp.send('Page.stopScreencast');
  await b.close();

  // resample to constant fps
  const t0 = frames[0].t, t1 = frames[frames.length - 1].t; const total = Math.floor((t1 - t0) * FPS);
  const w = desk ? 1440 : 780, h = desk ? 810 : 1688;
  const ff = spawn(FFMPEG, ['-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', String(FPS), '-i', 'pipe:0', '-y', '-an', '-r', String(FPS),
    '-c:v', 'vp8', '-b:v', desk ? '1500k' : '800k', '-qmin', '4', '-qmax', '40', '-deadline', 'good', '-threads', '4',
    '-vf', `scale=${desk ? 1280 : 520}:-2`, `${OUT}/${kind}-${key}.webm`]);
  let j = 0;
  for (let i = 0; i < total; i++) { const tt = t0 + i / FPS; while (j + 1 < frames.length && frames[j + 1].t <= tt) j++;
    if (!ff.stdin.write(frames[j].d)) await new Promise(r => ff.stdin.once('drain', r)); }
  if (process.env.SAMPLES) require('fs').writeFileSync(`${OUT}/first-${kind}-${key}.jpg`, frames[2].d);
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  console.log(key, kind, 'frames', frames.length, 'secs', (t1 - t0).toFixed(1), 'fps', (frames.length / (t1 - t0)).toFixed(1));
})();
