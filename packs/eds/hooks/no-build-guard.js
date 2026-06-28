#!/usr/bin/env node
// no-build-guard.js — fail-closed pre-edit hook.
//
// Edge Delivery Services ships vanilla JS/CSS with no build step and no runtime
// node_modules. This hook inspects the file in argv[2] and blocks edits that
// would introduce a bundler/build tool, build tooling config, or a runtime
// dependency. It is deliberately conservative to avoid false positives, but it
// blocks obvious build-tool config files. On a violation it prints to stderr
// and exits 1 (FAIL CLOSED); otherwise it exits 0. Node 20 built-ins only.

import fs from 'node:fs';
import path from 'node:path';

function fail(message) {
  process.stderr.write(`[eds:no-build-guard] ${message}\n`);
  process.exit(1);
}

// Bundler / build-tool config filenames. Their mere presence implies a build.
const BUILD_CONFIG_BASENAMES = [
  'webpack.config.js', 'webpack.config.mjs', 'webpack.config.cjs', 'webpack.config.ts',
  'vite.config.js', 'vite.config.mjs', 'vite.config.cjs', 'vite.config.ts',
  'rollup.config.js', 'rollup.config.mjs', 'rollup.config.cjs', 'rollup.config.ts',
  'esbuild.config.js', 'esbuild.config.mjs',
  'parcel.config.js', 'snowpack.config.js', 'gulpfile.js', 'gruntfile.js',
  'tsconfig.json', 'babel.config.js', '.babelrc', '.babelrc.json',
  'turbo.json',
];

function main() {
  const file = process.argv[2];
  if (!file) process.exit(0);

  const base = path.basename(file).toLowerCase();
  const normalized = file.replace(/\\/g, '/');

  // 1) Obvious build-tool configuration files.
  if (BUILD_CONFIG_BASENAMES.includes(base)) {
    fail(
      `Blocked: "${base}" introduces a build/transpile step. EDS runs vanilla ` +
      `JS/CSS with no bundler. See the no-build-step rule.`,
    );
  }

  let source = '';
  try {
    source = fs.readFileSync(file, 'utf8');
  } catch {
    // New or unreadable file: nothing to inspect, allow.
    process.exit(0);
  }

  // 2) package.json gaining runtime dependencies or build tooling.
  if (base === 'package.json') {
    let pkg;
    try {
      pkg = JSON.parse(source);
    } catch {
      // Malformed JSON: not our gate to enforce here.
      process.exit(0);
    }
    const deps = pkg.dependencies && typeof pkg.dependencies === 'object'
      ? Object.keys(pkg.dependencies)
      : [];
    if (deps.length > 0) {
      fail(
        `Blocked: package.json declares runtime "dependencies" (${deps.join(', ')}). ` +
        `EDS has no runtime node_modules; prefer platform APIs. See the lean-deps and ` +
        `no-build-step rules.`,
      );
    }
    const devDeps = pkg.devDependencies && typeof pkg.devDependencies === 'object'
      ? Object.keys(pkg.devDependencies)
      : [];
    const BUILD_TOOLS = ['webpack', 'vite', 'rollup', 'parcel', 'esbuild', 'snowpack', 'babel', '@babel/core', 'typescript'];
    const offending = devDeps.filter((d) => BUILD_TOOLS.includes(d));
    if (offending.length > 0) {
      fail(
        `Blocked: package.json adds build tooling (${offending.join(', ')}). ` +
        `EDS ships source as-authored with no build step. See the no-build-step rule.`,
      );
    }
    process.exit(0);
  }

  // 3) A block module importing from node_modules (bare specifier).
  if (/(^|\/)blocks\/.+\.(js|mjs)$/.test(normalized)) {
    // Match import/from specifiers that are NOT relative ('./' '../') and NOT
    // absolute URLs or root-relative paths ('/', 'http'). Those bare names
    // resolve from node_modules and require a build to ship.
    const importRe = /(?:import\s+[^'"]*from\s*|import\s*|require\s*\(\s*)['"]([^'"]+)['"]/g;
    let m;
    while ((m = importRe.exec(source)) !== null) {
      const spec = m[1];
      const isRelative = spec.startsWith('./') || spec.startsWith('../');
      const isRootOrUrl = spec.startsWith('/') || /^[a-z]+:/i.test(spec);
      if (!isRelative && !isRootOrUrl) {
        fail(
          `Blocked: ${file} imports the bare specifier "${spec}", which resolves ` +
          `from node_modules and needs a build step to ship. Use a relative path, a ` +
          `root-relative URL, or a platform API. See the no-build-step and lean-deps rules.`,
        );
      }
    }
  }

  process.exit(0);
}

main();
