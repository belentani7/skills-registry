import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseRegistry, rawSkillUrl, searchSkills, installSkill, listSkills } from '../src/index.ts';
const entry = { name: 'meta-skill', version: '1.0.0', category: 'Routing', description: 'Offline router', license: 'MIT', repository: 'https://github.com/belentani7/meta-skill', source: 'https://github.com/belentani7/meta-skill/blob/main/meta-skill/SKILL.md', tags: ['offline'] };
const skills = parseRegistry({ count: 1, skills: [entry] });
const document = '---\nname: meta-skill\ndescription: router\n---\n';
const fake = async () => new Response(document);
test('current name-based schema and external source', () => {
  assert.equal(searchSkills(skills, 'OFFLINE')[0].name, entry.name);
  assert.equal(rawSkillUrl(skills[0]), 'https://raw.githubusercontent.com/belentani7/meta-skill/main/meta-skill/SKILL.md');
});
test('reject malformed count, duplicates and foreign URLs', () => {
  assert.throws(() => parseRegistry({ count: 2, skills: [entry] }));
  assert.throws(() => parseRegistry({ count: 2, skills: [entry, entry] }));
  assert.throws(() => parseRegistry({ count: 1, skills: [{ ...entry, source: 'https://evil.example/SKILL.md' }] }));
  assert.throws(() => parseRegistry({ count: 1, skills: [{ ...entry, name: '../escape' }] }));
});
test('install exact document, list, repeat without overwrite, reject changed version', async () => {
  const root = mkdtempSync(join(tmpdir(), 'skills-test-'));
  try {
    await installSkill(skills, entry.name, root, fake);
    assert.equal(readFileSync(join(root, entry.name, 'SKILL.md'), 'utf8'), document);
    assert.deepEqual(listSkills(root), ['meta-skill v1.0.0']);
    await installSkill(skills, entry.name, root, fake);
    await assert.rejects(installSkill(skills, entry.name, root, async () => new Response(document + 'changed')), /refusing overwrite/);
    assert.equal(readFileSync(join(root, entry.name, 'SKILL.md'), 'utf8'), document);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
test('HTTP failure, traversal and dependency cycle leave no installed files', async () => {
  const root = mkdtempSync(join(tmpdir(), 'skills-test-'));
  try {
    await assert.rejects(installSkill(skills, entry.name, root, async () => new Response('missing', { status: 404 })), /HTTP 404/);
    await assert.rejects(installSkill(skills, '../escape', root, fake), /Invalid skill name/);
    const cyclic = parseRegistry({ count: 1, skills: [{ ...entry, dependencies: [entry.name] }] });
    await assert.rejects(installSkill(cyclic, entry.name, root, fake), /Dependency cycle/);
    assert.equal(existsSync(join(root, entry.name)), false);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
