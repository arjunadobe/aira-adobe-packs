#!/usr/bin/env node
// lint-report.js — best-effort, report-only check on a saved file.
// Reads a file path from argv[2], flags a few common smells (leftover debug
// prints, very long lines, TODO/FIXME markers), prints findings to stdout, and
// ALWAYS exits 0. It never blocks. Uses only Node built-ins; no dependencies.

import { readFileSync } from 'node:fs';

const filePath = process.argv[2];

if (!filePath) {
  // Report-only: nothing to do, but never block.
  process.exit(0);
}

let contents;
try {
  contents = readFileSync(filePath, 'utf8');
} catch (err) {
  process.stdout.write(`lint-report: could not read ${filePath} (${err.message}); skipping.\n`);
  process.exit(0);
}

const MAX_LINE_LENGTH = 200;
const lines = contents.split(/\r?\n/);
const findings = [];

const debugPrint = /\b(?:console\.(?:log|debug)|System\.out\.println|print\s*\(|fmt\.Print(?:ln|f)?)\b|\bdebugger\b/;
const todoMarker = /\b(?:TODO|FIXME|XXX|HACK)\b/;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const lineNo = i + 1;

  if (debugPrint.test(line)) {
    findings.push(`  line ${lineNo}: leftover debug print or breakpoint`);
  }
  if (todoMarker.test(line)) {
    findings.push(`  line ${lineNo}: unresolved TODO/FIXME marker`);
  }
  if (line.length > MAX_LINE_LENGTH) {
    findings.push(`  line ${lineNo}: very long line (${line.length} chars)`);
  }
}

if (findings.length > 0) {
  process.stdout.write(`lint-report: ${filePath}\n`);
  process.stdout.write(findings.join('\n') + '\n');
} else {
  process.stdout.write(`lint-report: ${filePath} — no findings.\n`);
}

// Report-only: always succeed.
process.exit(0);
