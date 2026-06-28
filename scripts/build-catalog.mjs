#!/usr/bin/env node
// Build catalog/index.json and triggers.json from the packs/ tree.
// Node 20 ESM, built-ins only. A minimal front-matter parser is inlined below;
// it supports scalars, inline arrays ([a, b]), and inline objects ({ k: v }),
// which is the only YAML shape the authorable files use.

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PACKS_DIR = join(ROOT, 'packs');

const AUTHORABLE = [
  { dir: 'rules', kind: 'rule', recursive: false },
  { dir: 'skills', kind: 'skill', recursive: true, file: 'SKILL.md' },
  { dir: 'agents', kind: 'subagent', recursive: false },
  { dir: 'commands', kind: 'command', recursive: false },
];

// ---------------------------------------------------------------------------
// Minimal front-matter parser
// ---------------------------------------------------------------------------

function stripQuotes(s) {
  const t = s.trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    return t.slice(1, -1);
  }
  return t;
}

function coerceScalar(raw) {
  const t = raw.trim();
  if (t === 'true') return true;
  if (t === 'false') return false;
  if (t === 'null' || t === '~' || t === '') return null;
  return stripQuotes(t);
}

function parseInlineArray(raw) {
  const inner = raw.trim().replace(/^\[/, '').replace(/\]$/, '').trim();
  if (inner === '') return [];
  return inner.split(',').map((p) => coerceScalar(p)).filter((v) => v !== null && v !== '');
}

function parseInlineObject(raw) {
  const inner = raw.trim().replace(/^\{/, '').replace(/\}$/, '').trim();
  const out = {};
  if (inner === '') return out;
  for (const part of inner.split(',')) {
    const idx = part.indexOf(':');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    out[k] = coerceScalar(part.slice(idx + 1));
  }
  return out;
}

function parseValue(raw) {
  const t = raw.trim();
  if (t.startsWith('[')) return parseInlineArray(t);
  if (t.startsWith('{')) return parseInlineObject(t);
  return coerceScalar(t);
}

export function parseFrontMatter(content, filePath) {
  if (!content.startsWith('---')) {
    throw new Error(`Missing front-matter in ${filePath}`);
  }
  const rest = content.slice(3);
  const end = rest.indexOf('\n---');
  if (end === -1) {
    throw new Error(`Unterminated front-matter in ${filePath}`);
  }
  const fmBlock = rest.slice(0, end);
  // Body begins after the closing '---' line.
  const afterFence = rest.slice(end + 4);
  const body = afterFence.replace(/^[^\n]*\n/, '');

  const data = {};
  for (const line of fmBlock.split('\n')) {
    const trimmed = line.trim();
    if (trimmed === '' || trimmed.startsWith('#')) continue;
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1);
    data[key] = parseValue(value);
  }
  return { data, body };
}

// ---------------------------------------------------------------------------
// Walk packs
// ---------------------------------------------------------------------------

function sha256(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

function listMarkdown(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => join(dir, f));
}

function listSkillFiles(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir)) {
    const sub = join(dir, entry);
    if (statSync(sub).isDirectory()) {
      const skillFile = join(sub, 'SKILL.md');
      if (existsSync(skillFile)) out.push(skillFile);
    }
  }
  return out;
}

function collectItems(packId, packDir, errors) {
  const items = [];
  for (const spec of AUTHORABLE) {
    const dir = join(packDir, spec.dir);
    const files = spec.recursive ? listSkillFiles(dir) : listMarkdown(dir);
    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      let parsed;
      try {
        parsed = parseFrontMatter(content, file);
      } catch (e) {
        errors.push(e.message);
        continue;
      }
      const { data, body } = parsed;
      const relPath = relative(ROOT, file);
      const slug = data.id;
      if (!slug) {
        errors.push(`Missing id in ${relPath}`);
        continue;
      }
      const fullId = slug.includes(':') ? slug : `${packId}:${slug}`;
      items.push({
        id: fullId,
        kind: data.kind || spec.kind,
        source: packId,
        name: data.name || slug,
        description: data.description || '',
        tags: Array.isArray(data.tags) ? data.tags : [],
        topicTags: Array.isArray(data.topicTags) ? data.topicTags : [],
        activation: data.activation && typeof data.activation === 'object' ? data.activation : { mode: 'manual' },
        overridable: typeof data.overridable === 'boolean' ? data.overridable : undefined,
        path: relPath,
        sha256: sha256(body.trim()),
      });
    }
  }
  return items;
}

// ---------------------------------------------------------------------------
// Schema validation (hand-rolled, required fields + types)
// ---------------------------------------------------------------------------

const ITEM_KINDS = new Set(['rule', 'skill', 'subagent', 'command', 'hook']);

function validateIndex(index) {
  const errors = [];
  if (index.schemaVersion !== 1) errors.push('schemaVersion must be 1');
  if (typeof index.catalogVersion !== 'string') errors.push('catalogVersion must be a string');
  if (!Array.isArray(index.sources)) errors.push('sources must be an array');
  if (!Array.isArray(index.items)) errors.push('items must be an array');

  const seenIds = new Set();
  for (const item of index.items || []) {
    const where = item.path || item.id || '<unknown>';
    if (typeof item.id !== 'string' || !/^[a-z0-9-]+:[a-z0-9-]+$/.test(item.id)) {
      errors.push(`Invalid namespaced id "${item.id}" (${where})`);
    }
    // A command may share its pack:slug with the skill or subagent it invokes,
    // so uniqueness is enforced per (kind, id) rather than globally.
    const key = `${item.kind}:${item.id}`;
    if (seenIds.has(key)) errors.push(`Duplicate ${item.kind} id "${item.id}" (${where})`);
    seenIds.add(key);
    if (!ITEM_KINDS.has(item.kind)) errors.push(`Invalid kind "${item.kind}" (${where})`);
    if (typeof item.source !== 'string') errors.push(`Missing source (${where})`);
    if (typeof item.name !== 'string' || item.name === '') errors.push(`Missing name (${where})`);
    if (typeof item.sha256 !== 'string' || item.sha256.length !== 64) errors.push(`Bad sha256 (${where})`);
    if (!item.activation || typeof item.activation.mode !== 'string') errors.push(`Missing activation.mode (${where})`);
  }
  return errors;
}

// ---------------------------------------------------------------------------
// Deterministic timestamp
// ---------------------------------------------------------------------------
// The catalog is committed and a CI step asserts `git diff --exit-code` stays
// clean. So the timestamp must only change when the catalog content changes:
// if the regenerated content matches what is already committed, reuse the
// existing generatedAt; otherwise prefer SOURCE_DATE_EPOCH for reproducible
// builds, falling back to wall-clock time.

function stableTimestamp(items, sources, version) {
  const existingPath = join(ROOT, 'catalog', 'index.json');
  const candidate = JSON.stringify({ schemaVersion: 1, catalogVersion: version, sources, items });
  if (existsSync(existingPath)) {
    try {
      const prev = JSON.parse(readFileSync(existingPath, 'utf8'));
      const prevCandidate = JSON.stringify({
        schemaVersion: prev.schemaVersion,
        catalogVersion: prev.catalogVersion,
        sources: prev.sources,
        items: prev.items,
      });
      if (prevCandidate === candidate && typeof prev.generatedAt === 'string') {
        return prev.generatedAt;
      }
    } catch {
      // fall through to a fresh timestamp
    }
  }
  const epoch = process.env.SOURCE_DATE_EPOCH;
  if (epoch && /^\d+$/.test(epoch)) {
    return new Date(Number(epoch) * 1000).toISOString();
  }
  return new Date().toISOString();
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main() {
  const errors = [];
  const version = readFileSync(join(ROOT, 'VERSION'), 'utf8').trim();

  const packIds = readdirSync(PACKS_DIR).filter((p) => {
    return statSync(join(PACKS_DIR, p)).isDirectory();
  }).sort();

  const sources = [];
  let items = [];

  for (const packId of packIds) {
    const packDir = join(PACKS_DIR, packId);
    const packJsonPath = join(packDir, 'pack.json');
    if (!existsSync(packJsonPath)) {
      errors.push(`Missing pack.json for pack "${packId}"`);
      continue;
    }
    const pack = JSON.parse(readFileSync(packJsonPath, 'utf8'));
    sources.push({
      id: pack.id,
      label: pack.name,
      trigger: pack.trigger ?? null,
      alwaysOn: Boolean(pack.alwaysOn),
    });
    items = items.concat(collectItems(packId, packDir, errors));
  }

  items.sort((a, b) => a.id.localeCompare(b.id));

  const index = {
    schemaVersion: 1,
    generatedAt: stableTimestamp(items, sources, version),
    catalogVersion: version,
    sources,
    items,
  };

  errors.push(...validateIndex(index));

  if (errors.length > 0) {
    console.error('Catalog build failed:');
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  writeFileSync(join(ROOT, 'catalog', 'index.json'), JSON.stringify(index, null, 2) + '\n');

  const triggers = {
    schemaVersion: 1,
    alwaysOn: sources.filter((s) => s.alwaysOn).map((s) => s.id),
    byTrigger: {},
  };
  for (const s of sources) {
    if (s.trigger) triggers.byTrigger[s.trigger] = s.id;
  }
  writeFileSync(join(ROOT, 'triggers.json'), JSON.stringify(triggers, null, 2) + '\n');

  console.log(`Catalog built: ${items.length} items across ${sources.length} packs.`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
