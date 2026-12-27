/**
 * Search used by the hero. It runs in the browser on an index made at build
 * time: TF-IDF vectors compared by cosine similarity, with a small synonym
 * list so that "llm" also finds "OpenAI". No model, no server, no tracking.
 */
export type Kind = 'project' | 'experience' | 'learning';

export type Doc = {
  title: string;
  text: string;
  href: string;
  kind: Kind;
  /** Position in the point field. */
  pos: [number, number, number];
  /** Term id and weight pairs, flattened. */
  vec: number[];
};

export type Index = { terms: string[]; idf: number[]; docs: Doc[] };
export type Hit = { doc: number; score: number };

const STOP = new Set(
  'a about all am an and any are as at be been between both but by can did do does each for from had has have he her him his how i in into is it its let like me my not of on one or our out so some such than that the their them then there these they this those to up us use used uses using was we were what when where which who whom why will with would you your ahmed ashraf show tell work worked working'.split(' '),
);

const SYNONYMS: Record<string, string[]> = {
  llm: ['openai', 'gemini', 'llama', 'gpt'],
  chatgpt: ['openai', 'gpt', 'llm'],
  rag: ['retrieval', 'passage', 'embedding'],
  retrieval: ['rag'],
  agent: ['llm', 'automation'],
  backend: ['api', 'aspnet', 'nodejs', 'postgresql', 'server'],
  frontend: ['front-end', 'react', 'flutter', 'interface'],
  mobile: ['flutter', 'app'],
  android: ['appium', 'automation', 'flutter'],
  dotnet: ['aspnet', 'c#'],
  database: ['postgresql', 'sql', 'sqlite', 'redis'],
  vision: ['image', 'photo', 'vgg16', 'resnet50'],
  image: ['photo', 'vision'],
  classification: ['classifier', 'image', 'svm'],
  health: ['disease', 'clinical'],
  medical: ['disease', 'clinical'],
  healthcare: ['disease', 'clinical'],
  testing: ['test', 'qa'],
  quality: ['test', 'qa', 'validation'],
  reliability: ['validation', 'verified', 'recover', 'test'],
  reliable: ['validation', 'validate', 'verified', 'recover'],
  devop: ['github', 'ci'],
  education: ['degree', 'b.sc', 'university'],
  study: ['degree', 'university'],
  university: ['degree'],
  job: ['engineer', 'technology', 'innovation'],
  current: ['technology', 'innovation', 'pacip'],
  scraping: ['capture', 'automation'],
  saudi: ['riyadh', 'jahez'],
  rtl: ['right-to-left', 'arabic'],
  ocr: ['scanned', 'text'],
  award: ['achiever', 'graded', 'excellent'],
  security: ['jwt', 'authentication'],
  pipeline: ['capture', 'validate'],
  // Arabic questions reach the English index.
  عربي: ['arabic'],
  عربية: ['arabic'],
  خبرة: ['engineer', 'intern'],
  مشاريع: ['pacip', 'platform'],
  شهادات: ['specialization', 'certificate'],
  ذكاء: ['llm', 'model'],
  تعليم: ['degree', 'university'],
};

function stem(word: string): string {
  if (word.length < 5 || /[^a-z]|js$/.test(word)) return word;
  return word
    .replace(/ies$/, 'y')
    .replace(/(ch|sh|ss|x)es$/, '$1')
    .replace(/([^su])s$/, '$1')
    .replace(/(?<=[a-z]{4})(ing|ed)$/, '');
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/asp\.net/g, 'aspnet')
    .replace(/node\.js/g, 'nodejs')
    .replace(/next\.js/g, 'nextjs')
    .replace(/(^|\s)\.net/g, '$1dotnet')
    .replace(/(\d),(\d)/g, '$1$2')
    .split(/[^a-z0-9#+.\-\u0600-\u06ff]+/)
    .map((w) => w.replace(/^[.\-]+|[.\-]+$/g, ''))
    .filter((w) => (w.length > 1 || w === 'c') && !STOP.has(w))
    .map(stem);
}

/** Unit-length sparse vector as a map from term id to weight. */
export function vectorize(weights: Map<string, number>, termIds: Map<string, number>, idf: number[]): Map<number, number> {
  const vec = new Map<number, number>();
  let norm = 0;
  for (const [term, tf] of weights) {
    const id = termIds.get(term);
    if (id === undefined) continue;
    const w = (1 + Math.log(Math.max(tf, 0.1))) * idf[id];
    if (w <= 0) continue;
    vec.set(id, w);
    norm += w * w;
  }
  norm = Math.sqrt(norm) || 1;
  for (const [id, w] of vec) vec.set(id, w / norm);
  return vec;
}

const termMaps = new WeakMap<Index, Map<string, number>>();

export function search(index: Index, query: string, limit = 4): Hit[] {
  let termIds = termMaps.get(index);
  if (!termIds) termMaps.set(index, (termIds = new Map(index.terms.map((t, i) => [t, i]))));

  const weights = new Map<string, number>();
  for (const token of tokenize(query)) {
    weights.set(token, (weights.get(token) ?? 0) + 1);
    for (const s of (SYNONYMS[token] ?? []).map(stem)) if (!weights.has(s)) weights.set(s, 0.55);
  }
  const q = vectorize(weights, termIds, index.idf);
  if (!q.size) return [];

  const hits: Hit[] = [];
  index.docs.forEach((doc, i) => {
    let score = 0;
    for (let k = 0; k < doc.vec.length; k += 2) score += (q.get(doc.vec[k]) ?? 0) * doc.vec[k + 1];
    if (score > 0.06) hits.push({ doc: i, score });
  });
  hits.sort((a, b) => b.score - a.score);
  // At most two entries per project or role, so one page can't fill the list.
  const perTitle = new Map<string, number>();
  return hits
    .filter((h) => {
      const title = index.docs[h.doc].title;
      const n = perTitle.get(title) ?? 0;
      perTitle.set(title, n + 1);
      return n < 2;
    })
    .slice(0, limit);
}
