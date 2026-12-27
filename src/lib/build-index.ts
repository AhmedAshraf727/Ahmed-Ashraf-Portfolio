import { certificates } from '../content/certificates.ts';
import { education, roles } from '../content/experience.ts';
import { projects, smallProjects } from '../content/projects.ts';
import { skillGroups } from '../content/skills.ts';
import { tokenize, vectorize, type Index, type Kind } from './search.ts';

type Raw = { title: string; text: string; href: string; kind: Kind };

/** Every fact on the site becomes one searchable entry, and one point of light. */
function collect(): Raw[] {
  const out: Raw[] = [];
  for (const p of projects) {
    const href = `work/${p.slug}/`;
    const add = (text: string, hash = '') => out.push({ title: p.title, text, href: href + hash, kind: 'project' });
    add(p.summary);
    p.contributions.forEach((t) => add(t, '#role'));
    p.architecture.forEach((s) => add(`${s.name}: ${s.detail}`, '#system'));
    p.decisions.forEach((d) => add(`${d.title}. ${d.text}`, '#decisions'));
    p.results?.forEach((t) => add(t, '#results'));
  }
  for (const p of smallProjects) {
    out.push({ title: p.title, text: p.summary, href: '#also-built', kind: 'project' });
    p.details.forEach((t) => out.push({ title: p.title, text: t, href: '#also-built', kind: 'project' }));
  }
  for (const r of [...roles, education]) {
    const href = r.kind === 'study' ? '#credentials' : `#${r.id}`;
    r.points.forEach((t) => out.push({ title: `${r.title}, ${r.org}`, text: t, href, kind: r.kind === 'study' ? 'learning' : 'experience' }));
  }
  for (const c of certificates) {
    out.push({ title: c.title, text: `Certificate from ${c.issuer}, ${c.date.slice(0, 4)}.`, href: '#credentials', kind: 'learning' });
  }
  for (const g of skillGroups) {
    out.push({ title: g.name, text: g.skills.map((s) => s.name).join(', '), href: '#skills', kind: 'learning' });
  }
  return out;
}

export function buildIndex(): Index {
  const raw = collect();
  const counts = raw.map((d) => {
    const tf = new Map<string, number>();
    for (const t of tokenize(d.text)) tf.set(t, (tf.get(t) ?? 0) + 1);
    // Titles count for less than the sentence itself, so results stay varied.
    for (const t of tokenize(d.title)) tf.set(t, (tf.get(t) ?? 0) + 0.6);
    return tf;
  });

  const df = new Map<string, number>();
  counts.forEach((tf) => tf.forEach((_, t) => df.set(t, (df.get(t) ?? 0) + 1)));
  const terms = [...df.keys()];
  const idf = terms.map((t) => Math.log(1 + raw.length / df.get(t)!));
  const ids = new Map(terms.map((t, i) => [t, i]));
  const vecs = counts.map((tf) => vectorize(tf, ids, idf));
  const pos = layout(vecs);

  const r = (n: number) => Math.round(n * 1000) / 1000;
  return {
    terms,
    idf: idf.map(r),
    docs: raw.map((d, i) => ({ ...d, pos: pos[i].map(r) as [number, number, number], vec: [...vecs[i]].flatMap(([k, w]) => [k, r(w)]) })),
  };
}

/**
 * Multidimensional scaling: entries with similar wording end up close together.
 * Seeded, so the field looks the same on every build.
 */
function layout(vecs: Map<number, number>[]): [number, number, number][] {
  const n = vecs.length;
  let seed = 727;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const dist = vecs.map((a) =>
    vecs.map((b) => {
      let s = 0;
      a.forEach((w, k) => (s += w * (b.get(k) ?? 0)));
      return Math.sqrt(Math.max(0, 1 - Math.min(1, s * 1.8)));
    }),
  );
  let pts = vecs.map(() => [rand(), rand(), rand()]);
  for (let it = 0; it < 120; it++) {
    pts = pts.map((p, i) => {
      const next = [0, 0, 0];
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        const d = p.map((v, k) => v - pts[j][k]);
        const len = Math.hypot(...d) || 1e-6;
        for (let k = 0; k < 3; k++) next[k] += pts[j][k] + (dist[i][j] / len) * d[k];
      }
      return next.map((v) => v / (n - 1));
    });
  }
  const max = Math.max(...pts.map((p) => Math.hypot(...p)));
  return pts.map((p) => p.map((v) => v / max) as [number, number, number]);
}
