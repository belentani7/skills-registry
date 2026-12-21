#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync, readdirSync, lstatSync, existsSync, unlinkSync, rmdirSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { pathToFileURL } from 'node:url';
import process from 'node:process';

const VERSION = '1.0.0';
const DEFAULT_REPO = 'belentani7/skills-registry';
const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const REPO = /^[A-Za-z0-9-]+\/[A-Za-z0-9_.-]+$/;
const SEGMENT = /^[A-Za-z0-9_.-]+$/;
const MAX_BYTES = 1024 * 1024;

type Skill = { name: string; version: string; description: string; category: string; license: string; repository: string; source: string; tags: string[]; dependencies: string[] };

function validRepo(repo: string) {
  return REPO.test(repo) && repo.split('/').every(part => part !== '.' && part !== '..');
}

export function rawSkillUrl(skill: Pick<Skill, 'repository' | 'source'>): string {
  const repo = new URL(skill.repository);
  const src = new URL(skill.source);
  for (const url of [repo, src]) {
    if (url.origin !== 'https://github.com' || url.username || url.password || url.search || url.hash) throw new Error('Invalid GitHub source');
  }
  const name = repo.pathname.slice(1);
  const parts = src.pathname.slice(1).split('/');
  if (!validRepo(name) || parts.slice(0, 2).join('/') !== name || parts[2] !== 'blob' || parts.length < 5 || parts.at(-1) !== 'SKILL.md' || parts.some(p => !SEGMENT.test(p) || p === '.' || p === '..')) throw new Error('Invalid skill source path');
  return 'https://raw.githubusercontent.com/' + name + '/' + parts.slice(3).join('/');
}

export function parseRegistry(value: unknown): Skill[] {
  const registry = value as { count: number; skills: any[] };
  if (!registry || !Array.isArray(registry.skills) || registry.count !== registry.skills.length) throw new Error('Invalid registry count');
  const names = new Set<string>();
  return registry.skills.map(s => {
    if (!s || typeof s.name !== 'string' || !NAME.test(s.name) || names.has(s.name) || typeof s.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(s.version)) throw new Error('Invalid or duplicate skill');
    for (const key of ['description', 'category', 'license', 'repository', 'source']) if (typeof s[key] !== 'string' || !s[key].trim()) throw new Error('Missing skill field: ' + key);
    rawSkillUrl(s);
    const tags = s.tags ?? [], dependencies = s.dependencies ?? [];
    if (!Array.isArray(tags) || tags.some(t => typeof t !== 'string') || !Array.isArray(dependencies) || dependencies.some(d => typeof d !== 'string' || !NAME.test(d))) throw new Error('Invalid tags or dependencies');
    names.add(s.name);
    return { name: s.name, version: s.version, description: s.description, category: s.category, license: s.license, repository: s.repository, source: s.source, tags, dependencies };
  });
}

async function getText(url: string, fetcher: typeof fetch = fetch) {
  const res = await fetcher(url, { redirect: 'error', signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  if (Number(res.headers.get('content-length')) > MAX_BYTES) throw new Error('Response too large');
  const text = await res.text();
  if (Buffer.byteLength(text) > MAX_BYTES) throw new Error('Response too large');
  return text;
}

export function searchSkills(skills: Skill[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) throw new Error('Search query required');
  return skills.filter(s => [s.name, s.description, s.category, ...s.tags].some(t => t.toLowerCase().includes(q)));
}

export async function installSkill(skills: Skill[], id: string, root: string, fetcher: typeof fetch = fetch) {
  if (!NAME.test(id)) throw new Error('Invalid skill name');
  const order: Skill[] = [], active = new Set<string>(), seen = new Set<string>();
  function visit(name: string) {
    if (active.has(name)) throw new Error('Dependency cycle: ' + name);
    if (seen.has(name)) return;
    const skill = skills.find(s => s.name === name);
    if (!skill) throw new Error('Unknown skill: ' + name);
    active.add(name); for (const dep of skill.dependencies) visit(dep); active.delete(name);
    seen.add(name); order.push(skill);
  }
  visit(id);
  const files = [];
  for (const skill of order) {
    const document = await getText(rawSkillUrl(skill), fetcher);
    if (!document.replace(/\r\n/g, '\n').startsWith('---\nname: ' + skill.name + '\n')) throw new Error('Invalid skill document: ' + skill.name);
    files.push({ skill, document });
  }
  mkdirSync(root, { recursive: true });
  if (!lstatSync(root).isDirectory() || lstatSync(root).isSymbolicLink()) throw new Error('Unsafe skills directory');
  for (const { skill, document } of files) {
    const target = join(root, skill.name);
    if (existsSync(target)) {
      if (!lstatSync(target).isDirectory() || lstatSync(target).isSymbolicLink()) throw new Error('Unsafe existing skill: ' + skill.name);
      const existing = join(target, 'SKILL.md'), manifest = join(target, 'manifest.json');
      if (!existsSync(existing) || !existsSync(manifest) || !lstatSync(existing).isFile() || !lstatSync(manifest).isFile() || readFileSync(existing, 'utf8') !== document || JSON.parse(readFileSync(manifest, 'utf8')).version !== skill.version) throw new Error('Existing skill differs; refusing overwrite: ' + skill.name);
    }
  }
  for (const { skill, document } of files) {
    const target = join(root, skill.name);
    if (existsSync(target)) continue;
    mkdirSync(target);
    const written: string[] = [];
    try {
      for (const [file, content] of [['SKILL.md', document], ['manifest.json', JSON.stringify(skill, null, 2) + '\n']]) {
        const path = join(target, file);
        writeFileSync(path, content, { flag: 'wx' }); written.push(path);
      }
    } catch (e) {
      for (const path of written) unlinkSync(path);
      try { rmdirSync(target); } catch { /* preserve unexpected files */ }
      throw e;
    }
  }
  return order.map(s => s.name);
}

export function listSkills(root: string) {
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true }).filter(d => d.isDirectory() && NAME.test(d.name)).map(d => {
    const manifest = join(root, d.name, 'manifest.json');
    if (!existsSync(manifest)) return d.name + ' (no manifest)';
    if (!lstatSync(manifest).isFile()) throw new Error('Unsafe manifest: ' + d.name);
    const data = JSON.parse(readFileSync(manifest, 'utf8'));
    return d.name + ' v' + (data.version ?? '?');
  }).sort();
}

async function registry(repo = DEFAULT_REPO) {
  if (!validRepo(repo)) throw new Error('Expected owner/repository');
  const local = process.env.SKILLS_REGISTRY_FILE;
  const body = local ? readFileSync(local, 'utf8') : await getText('https://raw.githubusercontent.com/' + repo + '/main/registry.json');
  return parseRegistry(JSON.parse(body));
}

async function main(args = process.argv.slice(2)) {
  const root = join(homedir(), '.qwen', 'skills');
  const [command, arg, id] = args;
  if (command === 'list') { for (const line of listSkills(root)) console.log(line); return; }
  if (command === 'search' && arg) { for (const s of searchSkills(await registry(), args.slice(1).join(' '))) console.log(s.name + ' v' + s.version + ' — ' + s.description); return; }
  if (command === 'info' && arg) { const s = (await registry()).find(s => s.name === arg); if (!s) throw new Error('Unknown skill: ' + arg); console.log(JSON.stringify(s, null, 2)); return; }
  if (command === 'add' && arg && id) { console.log('Installed or already identical: ' + (await installSkill(await registry(arg), id, root)).join(', ')); return; }
  if (command === '--version' || command === '-V') { console.log(VERSION); return; }
  console.log('skills add <owner>/<repo> <name> | list | search <query> | info <name> | --version');
  if (command && command !== '--help' && command !== '-h') process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(e => { console.error('[skills] ' + e.message); process.exitCode = 1; });
