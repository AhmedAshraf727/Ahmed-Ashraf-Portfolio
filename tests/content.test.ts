import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { certificates } from '../src/content/certificates.ts';
import { education, roles } from '../src/content/experience.ts';
import { profile } from '../src/content/profile.ts';
import { projects, smallProjects } from '../src/content/projects.ts';
import { skillGroups } from '../src/content/skills.ts';

const ids = [...projects.map((p) => p.slug), ...smallProjects.map((p) => p.id), ...roles.map((r) => r.id), education.id, ...certificates.map((c) => c.id)];

test('ids are unique', () => assert.equal(new Set(ids).size, ids.length));

test('every skill points at evidence that exists', () => {
  for (const g of skillGroups) for (const s of g.skills) for (const id of s.usedIn) assert.ok(ids.includes(id), `${s.name}: ${id}`);
});

test('project images and the CV exist', () => {
  for (const p of projects) for (const m of p.media ?? []) assert.ok(existsSync(`src/assets/projects/${m.src}.png`), m.src);
  assert.ok(existsSync(`public/${profile.cvFile}`));
});

test('dates are valid and in order', () => {
  for (const r of [...roles, education]) {
    assert.match(r.start, /^\d{4}-(0[1-9]|1[0-2])$/);
    if (r.end) assert.ok(r.end >= r.start, r.id);
  }
});

test('all links are https', () => {
  const links = [...projects, ...smallProjects].flatMap((p) => p.links.map((l) => l.href)).concat(certificates.flatMap((c) => c.href ?? []));
  for (const l of links) assert.match(l, /^https:\/\//);
});
