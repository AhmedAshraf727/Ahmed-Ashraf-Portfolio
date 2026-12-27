import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildIndex } from '../src/lib/build-index.ts';
import { search, tokenize } from '../src/lib/search.ts';

const index = buildIndex();
const top = (q: string, n = 4) => search(index, q, n).map((h) => index.docs[h.doc]);

test('technology names survive tokenizing', () => {
  assert.deepEqual(tokenize('C# and ASP.NET Core, Node.js, .NET'), ['c#', 'aspnet', 'core', 'nodejs', 'dotnet']);
  assert.deepEqual(tokenize('2,200 meals'), ['2200', 'meal']);
});

test('questions a recruiter would ask find the right project', () => {
  const cases: [string, string][] = [
    ['answering questions from documents', 'AI Document Intelligence Platform'],
    ['rag', 'AI Document Intelligence Platform'],
    ['arabic search', 'PACIP (Marzouq)'],
    ['android automation', 'PACIP (Marzouq)'],
    ['clinical disease models', 'Multiple Disease Prediction'],
    ['image classification', 'Five models at Prodigy InfoTech'],
    ['redis cache', 'World Cup management API'],
  ];
  for (const [q, title] of cases) assert.ok(top(q).some((d) => d.title === title), `${q}: ${top(q).map((d) => d.title)}`);
});

test('scores are cosine similarities, sorted', () => {
  const hits = search(index, 'how do you keep data reliable with tests', 10);
  assert.ok(hits.length > 1);
  hits.forEach((h, i) => assert.ok(h.score > 0 && h.score <= 1.0001 && (i === 0 || hits[i - 1].score >= h.score)));
});

test('nonsense and empty queries return nothing', () => {
  assert.deepEqual(search(index, 'zzqx blorp'), []);
  assert.deepEqual(search(index, '   '), []);
});
