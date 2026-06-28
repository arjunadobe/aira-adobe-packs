#!/usr/bin/env node
// secret-guard.js — pre-edit guard that fails CLOSED.
// Reads a file path from argv[2], scans the contents for likely hardcoded
// secrets, and exits non-zero to block the edit when one is found or when the
// file cannot be read. Uses only Node built-ins; no external dependencies.

import { readFileSync } from 'node:fs';

const filePath = process.argv[2];

if (!filePath) {
  process.stderr.write('secret-guard: no file path provided; blocking.\n');
  process.exit(1);
}

let contents;
try {
  contents = readFileSync(filePath, 'utf8');
} catch (err) {
  // Fail closed: if we cannot inspect the file, do not allow the edit.
  process.stderr.write(
    `secret-guard: cannot read ${filePath} (${err.message}); blocking.\n`
  );
  process.exit(1);
}

// Each pattern targets a common hardcoded-secret shape. Kept deliberately
// conservative to limit noise while still failing closed on real matches.
const patterns = [
  { name: 'access key id', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'private key block', re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/ },
  { name: 'bearer token', re: /\bBearer\s+[A-Za-z0-9._\-]{20,}\b/ },
  { name: 'assigned password', re: /(?:password|passwd|pwd)\s*[:=]\s*['"][^'"]{6,}['"]/i },
  { name: 'assigned secret or token', re: /(?:secret|api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret)\s*[:=]\s*['"][^'"]{8,}['"]/i },
  { name: 'connection string with credentials', re: /\b[a-z][a-z0-9+.\-]*:\/\/[^\s:@/]+:[^\s:@/]+@/i },
  { name: 'long hex token', re: /['"][0-9a-f]{40,}['"]/i },
  { name: 'long base64 token', re: /['"][A-Za-z0-9+/]{40,}={0,2}['"]/ },
];

const lines = contents.split(/\r?\n/);
const findings = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  for (const pattern of patterns) {
    if (pattern.re.test(line)) {
      findings.push({ line: i + 1, name: pattern.name });
      break; // one finding per line is enough to block
    }
  }
}

if (findings.length > 0) {
  process.stderr.write(
    `secret-guard: blocked edit to ${filePath} — likely hardcoded secret(s):\n`
  );
  for (const f of findings) {
    process.stderr.write(`  line ${f.line}: possible ${f.name}\n`);
  }
  process.stderr.write(
    'Move the value to an environment variable or a secret manager, then retry.\n'
  );
  process.exit(1);
}

process.exit(0);
