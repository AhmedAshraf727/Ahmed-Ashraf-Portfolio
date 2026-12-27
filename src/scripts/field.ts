import type { Hit, Index, Kind } from '../lib/search.ts';

/**
 * The hero's field of light. Every point is one fact from the site, placed at
 * build time so that similar facts sit together. Drawn on a 2D canvas: about a
 * thousand sprites a frame, no library, and it only runs while visible.
 */
export type Field = { light(hits: Hit[]): void };

type Dust = { p: [number, number, number]; a: number };
type Screen = { x: number; y: number; z: number; s: number };

const DUST = 620;

export function createField(canvas: HTMLCanvasElement, slot: HTMLElement, tip: HTMLElement, index: Index, base: string): Field {
  const ctx = canvas.getContext('2d')!;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const host = canvas.parentElement!;

  let w = 0, h = 0, dpr = 1, cx = 0, cy = 0, radius = 0;
  let sprites: Record<Kind | 'lit' | 'dust', HTMLCanvasElement>;
  let lineColor = '', inkColor = '', light = false;
  let angle = 0.6, tilt = -0.18, targetTilt = -0.18, push = 0, targetPush = 0;
  let intro = calm ? 1 : 0, running = false, last = 0, hover = -1;
  let ranked: number[] = [], link = 0;
  const glow = new Float32Array(index.docs.length);
  const screen: Screen[] = index.docs.map(() => ({ x: 0, y: 0, z: 0, s: 0 }));

  let seed = 99;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const dust: Dust[] = Array.from({ length: coarse ? DUST / 2 : DUST }, () => {
    const r = 0.5 + Math.pow(rand(), 0.6) * 1.5, u = rand() * 2 - 1, t = rand() * Math.PI * 2, q = Math.sqrt(1 - u * u);
    return { p: [r * q * Math.cos(t), r * u * 0.8, r * q * Math.sin(t)], a: 0.15 + rand() * 0.5 };
  });

  function sprite(color: string, core: number) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    const mix = (a: number) => `color-mix(in srgb, ${color} ${a}%, transparent)`;
    grad.addColorStop(0, color);
    grad.addColorStop(core, color);
    grad.addColorStop(core + 0.05, mix(light ? 22 : 38));
    grad.addColorStop(1, mix(0));
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return c;
  }

  function paint() {
    const css = getComputedStyle(document.documentElement);
    const v = (n: string) => css.getPropertyValue(n).trim();
    light = document.documentElement.dataset.theme === 'light';
    lineColor = v('--lit');
    inkColor = v('--ink');
    sprites = {
      project: sprite(v('--c-project'), 0.3), experience: sprite(v('--c-experience'), 0.3), learning: sprite(v('--c-learning'), 0.3),
      lit: sprite(v('--lit'), 0.34), dust: sprite(v('--ink-soft'), 0.2),
    };
  }

  function resize() {
    const box = host.getBoundingClientRect(), s = slot.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, coarse ? 1.5 : 1.75);
    w = box.width; h = box.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    cx = s.left - box.left + s.width / 2; cy = s.top - box.top + s.height / 2;
    radius = Math.min(s.width * 0.46, s.height * (s.width < 500 ? 0.52 : 0.6));
    if (!running) draw(performance.now());
  }

  function project(p: readonly number[], out: Screen) {
    const a = angle + push, ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(tilt), st = Math.sin(tilt);
    const x = p[0] * ca - p[2] * sa, z1 = p[0] * sa + p[2] * ca;
    const y = p[1] * ct - z1 * st, z = p[1] * st + z1 * ct;
    const s = 2.6 / (2.6 + z);
    out.x = cx + x * radius * s; out.y = cy + y * radius * s; out.z = z; out.s = s;
  }

  const tmp: Screen = { x: 0, y: 0, z: 0, s: 0 };

  function draw(now: number) {
    const dt = Math.min(50, now - last || 16);
    last = now;
    const k = calm ? 1 : 1 - Math.exp(-dt / 160);
    if (!calm) {
      angle += dt * (ranked.length ? 0.00004 : 0.00009);
      intro = Math.min(1, intro + dt / 1900);
    }
    tilt += (targetTilt - tilt) * k * 0.4;
    push += (targetPush - push) * k * 0.4;
    link += ((ranked.length ? 1 : 0) - link) * k * 0.7;
    const e = 1 - Math.pow(1 - intro, 4), spread = 1 + (1 - e) * 1.8;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    for (const d of dust) {
      project([d.p[0] * spread, d.p[1] * spread, d.p[2] * spread], tmp);
      const size = 5.5 * tmp.s;
      ctx.globalAlpha = d.a * Math.min(1, tmp.s * 0.75) * (light ? 0.55 : 0.6) * e;
      ctx.drawImage(sprites.dust, tmp.x - size / 2, tmp.y - size / 2, size, size);
    }

    const order: number[] = [];
    index.docs.forEach((doc, i) => {
      const lag = 1 + (spread - 1) * (0.6 + (i % 7) / 7);
      project([doc.pos[0] * lag, doc.pos[1] * lag, doc.pos[2] * lag], screen[i]);
      const target = ranked.includes(i) || hover === i ? 1 : 0;
      glow[i] += (target - glow[i]) * k;
      order.push(i);
    });
    order.sort((a, b) => screen[b].z - screen[a].z);

    // Lines meet at the centre of the results: where the question landed.
    if (link > 0.02 && ranked.length) {
      let mx = 0, my = 0;
      for (const i of ranked) { mx += screen[i].x / ranked.length; my += screen[i].y / ranked.length; }
      ctx.strokeStyle = lineColor; ctx.lineWidth = 1.5;
      for (const i of ranked) {
        const s = screen[i];
        ctx.globalAlpha = 0.75 * link;
        ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + (s.x - mx) * link, my + (s.y - my) * link); ctx.stroke();
      }
      ctx.globalAlpha = link;
      ctx.fillStyle = lineColor;
      ctx.save(); ctx.translate(mx, my); ctx.rotate(Math.PI / 4); ctx.fillRect(-4, -4, 8, 8); ctx.restore();
    }

    const dim = ranked.length ? 0.5 : 1;
    for (const i of order) {
      const s = screen[i], g = glow[i], size = (19 + g * 22) * s.s;
      ctx.globalAlpha = Math.min(1, Math.max(0.25, s.s - 0.12) * (dim + g)) * e;
      ctx.drawImage(sprites[index.docs[i].kind], s.x - size / 2, s.y - size / 2, size, size);
      if (g > 0.03) {
        ctx.globalAlpha = g;
        ctx.drawImage(sprites.lit, s.x - size / 2, s.y - size / 2, size, size);
      }
    }

    ctx.font = '600 15px "Kufam Variable", sans-serif';
    ctx.fillStyle = inkColor;
    ctx.globalAlpha = link;
    ranked.forEach((i, r) => ctx.fillText(String(r + 1), screen[i].x + 13, screen[i].y - 9));
    ctx.globalAlpha = 1;
    if (hover >= 0) placeTip();
  }

  const frame = (now: number) => { if (!running) return; draw(now); requestAnimationFrame(frame); };
  let visible = false;
  function update() {
    const go = visible && !document.hidden && !calm;
    if (go && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    if (!go) running = false;
  }
  const still = () => { if (!running) { draw(performance.now()); } };

  function placeTip() {
    const s = screen[hover], half = tip.offsetWidth / 2;
    tip.style.transform = `translate(${Math.max(half + 8, Math.min(w - half - 8, s.x)) - half}px, ${s.y + 20}px)`;
  }
  function pick(e: PointerEvent) {
    const box = canvas.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
    let best = -1, d = coarse ? 28 : 18;
    screen.forEach((s, i) => { const l = Math.hypot(s.x - x, s.y - y); if (l < d) { d = l; best = i; } });
    return best;
  }
  function setHover(i: number) {
    if (i === hover) return;
    hover = i;
    canvas.style.cursor = i >= 0 ? 'pointer' : '';
    tip.hidden = i < 0;
    if (i >= 0) {
      const doc = index.docs[i];
      tip.querySelector('strong')!.textContent = doc.title;
      tip.querySelector('span')!.textContent = doc.text;
      placeTip();
    }
    still();
  }

  if (!coarse) {
    host.addEventListener('pointermove', (e) => {
      targetPush = (e.clientX / innerWidth - 0.5) * 0.5;
      targetTilt = -0.18 + (e.clientY / innerHeight - 0.5) * 0.35;
      setHover(e.target === canvas ? pick(e) : -1);
    }, { passive: true });
    host.addEventListener('pointerleave', () => setHover(-1));
  }
  canvas.addEventListener('click', (e) => {
    const i = pick(e as PointerEvent);
    // On touch, the first tap reads the point and the second follows it.
    if (coarse && i !== hover) return setHover(i);
    if (i >= 0) location.href = base + index.docs[i].href;
  });

  paint();
  resize();
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('themechange', () => { paint(); still(); });

  return { light(hits) { ranked = hits.map((x) => x.doc); setHover(-1); still(); } };
}
