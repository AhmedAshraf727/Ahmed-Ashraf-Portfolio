import { search, type Hit, type Index } from '../lib/search.ts';
import { createField, type Field } from './field.ts';

const root = document.querySelector<HTMLElement>('[data-ask]');

if (root) {
  const base = root.dataset.base!;
  const form = root.querySelector('form')!;
  const input = root.querySelector('input')!;
  const list = root.querySelector('ol')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const row = root.querySelector<HTMLTemplateElement>('template')!;
  const hero = root.closest<HTMLElement>('.hero')!;

  let index: Index | undefined, field: Field | undefined, touched = false;

  const ready = fetch(`${base}search-index.json`).then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json() as Promise<Index>;
  });

  const render = (hits: Hit[], announce: boolean) => {
    list.replaceChildren(
      ...hits.map((hit, i) => {
        const doc = index!.docs[hit.doc];
        const li = row.content.firstElementChild!.cloneNode(true) as HTMLElement;
        li.style.setProperty('--i', String(i));
        li.querySelector('a')!.href = base + doc.href;
        li.querySelector('[data-rank]')!.textContent = String(i + 1);
        li.querySelector('[data-title]')!.textContent = doc.title;
        li.querySelector('[data-text]')!.textContent = doc.text;
        li.querySelector('[data-score]')!.textContent = hit.score.toFixed(2);
        return li;
      }),
    );
    field?.light(hits);
    const empty = input.value.trim() && !hits.length;
    status.textContent = empty
      ? 'Nothing here matches that. Try a technology, such as Flutter, or a topic, such as testing.'
      : announce ? `${hits.length} results` : '';
    status.classList.toggle('visually-hidden', !empty);
  };

  const run = (announce = false) => index && render(search(index, input.value, 3), announce);

  ready.then((data) => {
    index = data;
    field = createField(hero.querySelector('canvas')!, hero.querySelector<HTMLElement>('[data-slot]')!, hero.querySelector<HTMLElement>('[data-tip]')!, data, base);
    if (touched) return run(true);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return run();
    setTimeout(demo, 1700);
  }).catch(() => {
    status.textContent = 'Search could not load. Reload the page to try again.';
    status.classList.remove('visually-hidden');
  });

  /** Types the example question once, so visitors see what the box does. */
  async function demo() {
    const text = input.defaultValue;
    for (let n = 1; n <= text.length && !touched; n++) {
      input.value = text.slice(0, n);
      await new Promise((r) => setTimeout(r, 34));
    }
    if (!touched) run();
  }

  let timer = 0;
  input.addEventListener('focus', () => { if (!touched) { touched = true; input.select(); } });
  input.addEventListener('input', () => { touched = true; clearTimeout(timer); timer = window.setTimeout(() => run(true), 140); });
  form.addEventListener('submit', (e) => { e.preventDefault(); touched = true; run(true); });
  root.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) =>
    b.addEventListener('click', () => { touched = true; input.value = b.textContent!.trim(); run(true); }),
  );
}
