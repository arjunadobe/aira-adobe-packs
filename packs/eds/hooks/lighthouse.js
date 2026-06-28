#!/usr/bin/env node
// lighthouse.js — optional pre-commit performance audit (stub).
//
// A full Lighthouse audit is heavy and requires a running page, so it is
// DISABLED by default in hooks.json. This stub explains how to enable it and
// exits 0 without doing any work or making any network calls. Node 20
// built-ins only; no dependencies.

console.log(
  '[eds:lighthouse] Optional pre-commit Lighthouse audit is disabled by default.\n' +
  'To enable it, set this hook\'s "enabled" field to true in packs/eds/hooks/hooks.json,\n' +
  'then wire this script to run a Lighthouse audit against your local or preview URL and\n' +
  'gate the commit on the Core Web Vitals budget (see the performance-budget rule).\n' +
  'This stub performs no work and makes no network calls.',
);

process.exit(0);
