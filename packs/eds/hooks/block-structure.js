#!/usr/bin/env node
// block-structure.js — report-only hook.
//
// Given a file path in argv[2], if the file is a JavaScript module under a
// blocks/ path, best-effort check that it exposes a default export named or
// aliased `decorate`. Findings are printed to stdout. This hook is advisory:
// it ALWAYS exits 0 and never blocks a save. Node 20 built-ins only.

import fs from 'node:fs';

function isBlockJs(file) {
  if (!file) return false;
  const normalized = file.replace(/\\/g, '/');
  return /(^|\/)blocks\/.+\.js$/.test(normalized);
}

function hasDecorateDefaultExport(source) {
  // export default function decorate(...) { ... }
  if (/export\s+default\s+function\s+decorate\b/.test(source)) return true;
  // export default decorate;  (alias of a declared function)
  if (/export\s+default\s+decorate\s*;?/.test(source)) return true;
  // const decorate = ...; export default decorate;
  if (/\bdecorate\b/.test(source) && /export\s+default\b/.test(source)) {
    // export { decorate as default }
    if (/export\s*\{[^}]*\bdecorate\s+as\s+default\b[^}]*\}/.test(source)) return true;
    // export default with a decorate identifier present (best-effort)
    if (/export\s+default\s+[^;]*\bdecorate\b/.test(source)) return true;
  }
  // export { decorate as default };
  if (/export\s*\{[^}]*\bdecorate\s+as\s+default\b[^}]*\}/.test(source)) return true;
  return false;
}

function main() {
  const file = process.argv[2];
  if (!isBlockJs(file)) {
    process.exit(0);
  }
  let source = '';
  try {
    source = fs.readFileSync(file, 'utf8');
  } catch {
    // Unreadable file is not our concern in a report-only hook.
    process.exit(0);
  }
  if (hasDecorateDefaultExport(source)) {
    console.log(`[eds:block-structure] OK: ${file} exports a default decorate function.`);
  } else {
    console.log(
      `[eds:block-structure] Note: ${file} does not appear to export a default ` +
      `decorate(block) function. EDS blocks should expose ` +
      `\`export default function decorate(block) { ... }\`. See the block-structure rule.`,
    );
  }
  process.exit(0);
}

main();
