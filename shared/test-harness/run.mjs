#!/usr/bin/env node
// Validation harness for the pack catalog. Fails loudly with the offending path.
// Node 20 ESM, built-ins only.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontMatter } from '../../scripts/build-catalog.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PACKS_DIR = join(ROOT, 'packs');

const failures = [];
function fail(msg) {
  failures.push(msg);
}

const REQUIRED_PACK_FIELDS = ['id', 'name', 'version', 'description'];

const AUTHORABLE = [
  { dir: 'rules', kind: 'rule', recursive: false },
  { dir: 'skills', kind: 'skill', recursive: true },
  { dir: 'agents', kind: 'subagent', recursive: false },
  { dir: 'commands', kind: 'command', recursive: false },
];

function listMarkdown(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => join(dir, f));
}

function listSkillFiles(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir)) {
    const sub = join(dir, entry);
    if (statSync(sub).isDirectory()) {
      const skillFile = join(sub, 'SKILL.md');
      if (existsSync(skillFile)) out.push(skillFile);
      else fail(`Skill directory missing SKILL.md: ${relative(ROOT, sub)}`);
    }
  }
  return out;
}

// Track ids per kind to enforce uniqueness within a kind.
const idsByKind = new Map();
function noteId(kind, id, where) {
  if (!idsByKind.has(kind)) idsByKind.set(kind, new Map());
  const seen = idsByKind.get(kind);
  if (seen.has(id)) {
    fail(`Duplicate ${kind} id "${id}" in ${where} (also in ${seen.get(id)})`);
  } else {
    seen.set(id, where);
  }
}

function validateHooks(packId, hooksPath) {
  if (!existsSync(hooksPath)) return;
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(hooksPath, 'utf8'));
  } catch (e) {
    fail(`Invalid JSON in ${relative(ROOT, hooksPath)}: ${e.message}`);
    return;
  }
  const allowedEvents = new Set(['on-file-save', 'on-pre-edit', 'pre-commit']);
  if (!Array.isArray(parsed.hooks)) {
    fail(`hooks.json must have a "hooks" array: ${relative(ROOT, hooksPath)}`);
    return;
  }
  for (const hook of parsed.hooks) {
    const where = relative(ROOT, hooksPath);
    if (!allowedEvents.has(hook.event)) {
      fail(`Hook uses non-neutral event "${hook.event}" in ${where}`);
    }
    const mutating = hook.mutating === true;
    const enabled = hook.enabled !== false;
    if (mutating && enabled) {
      fail(`Mutating hook must ship disabled (enabled:false): "${hook.description || hook.run}" in ${where}`);
    }
  }
}

function validatePack(packId) {
  const packDir = join(PACKS_DIR, packId);
  const packJsonPath = join(packDir, 'pack.json');
  if (!existsSync(packJsonPath)) {
    fail(`Missing pack.json: ${packId}`);
    return;
  }
  let pack;
  try {
    pack = JSON.parse(readFileSync(packJsonPath, 'utf8'));
  } catch (e) {
    fail(`Invalid pack.json (${packId}): ${e.message}`);
    return;
  }
  for (const field of REQUIRED_PACK_FIELDS) {
    if (pack[field] === undefined || pack[field] === '') {
      fail(`pack.json missing "${field}": ${packId}`);
    }
  }
  if (pack.id !== packId) {
    fail(`pack.json id "${pack.id}" does not match directory "${packId}"`);
  }
  if (pack.alwaysOn && pack.trigger) {
    fail(`alwaysOn pack should not declare a trigger: ${packId}`);
  }

  for (const spec of AUTHORABLE) {
    const dir = join(packDir, spec.dir);
    const files = spec.recursive ? listSkillFiles(dir) : listMarkdown(dir);
    for (const file of files) {
      const where = relative(ROOT, file);
      let parsed;
      try {
        parsed = parseFrontMatter(readFileSync(file, 'utf8'), where);
      } catch (e) {
        fail(e.message);
        continue;
      }
      const { data } = parsed;
      if (!data.id) {
        fail(`Missing id: ${where}`);
        continue;
      }
      if (!data.name) fail(`Missing name: ${where}`);
      if (!data.description) fail(`Missing description: ${where}`);
      if (!data.kind) fail(`Missing kind: ${where}`);
      if (!data.activation || typeof data.activation.mode !== 'string') {
        fail(`Missing activation.mode: ${where}`);
      }

      // Namespacing: skills/commands/subagents must be pack:slug; rules may use
      // a bare slug but must still be unique within the rule kind.
      const id = data.id;
      if (spec.kind === 'rule') {
        if (!/^[a-z0-9-]+$/.test(id)) {
          fail(`Invalid rule id "${id}" (expected a bare slug): ${where}`);
        }
        noteId('rule', id, where);
      } else {
        if (!/^[a-z0-9-]+:[a-z0-9-]+$/.test(id)) {
          fail(`Non-namespaced ${spec.kind} id "${id}" (expected pack:slug): ${where}`);
        }
        noteId(spec.kind, id, where);
      }

      // Core security rules must be non-overridable.
      if (packId === 'core' && spec.kind === 'rule' && Array.isArray(data.topicTags) && data.topicTags.includes('security')) {
        if (id !== 'dependency-safety' && data.overridable !== false) {
          fail(`Core security rule must be overridable:false: ${where}`);
        }
      }
    }
  }

  validateHooks(packId, join(packDir, 'hooks', 'hooks.json'));
}

function selfTestParser() {
  const fixtures = join(ROOT, 'test', 'fixtures');
  const valid = join(fixtures, 'valid-rule.md');
  const bad = join(fixtures, 'missing-frontmatter.md');
  if (existsSync(valid)) {
    const { data } = parseFrontMatter(readFileSync(valid, 'utf8'), valid);
    if (data.id !== 'sample-rule') fail('Parser self-test: id mismatch on valid-rule.md');
    if (!data.activation || data.activation.mode !== 'pathGlob') fail('Parser self-test: activation not parsed');
    if (!Array.isArray(data.topicTags) || data.topicTags[0] !== 'security') fail('Parser self-test: topicTags not parsed');
    if (data.overridable !== false) fail('Parser self-test: boolean not coerced');
  }
  if (existsSync(bad)) {
    let threw = false;
    try {
      parseFrontMatter(readFileSync(bad, 'utf8'), bad);
    } catch {
      threw = true;
    }
    if (!threw) fail('Parser self-test: missing-frontmatter.md should have been rejected');
  }
}

function main() {
  selfTestParser();
  const packIds = readdirSync(PACKS_DIR).filter((p) => statSync(join(PACKS_DIR, p)).isDirectory()).sort();
  if (packIds.length === 0) fail('No packs found.');
  for (const packId of packIds) validatePack(packId);

  if (failures.length > 0) {
    console.error(`\nFAIL — ${failures.length} problem(s):`);
    for (const f of failures) console.error(`  - ${f}`);
    process.exit(1);
  }
  console.log(`OK — validated ${packIds.length} packs with no problems.`);
}

main();
