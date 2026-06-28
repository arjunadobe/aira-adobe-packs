---
kind: skill
id: core:secret-scan
name: Secret Scan
description: Scan the working tree for hardcoded secrets and report file and line without exposing full values.
activation: { mode: manual }
tags: [security, secrets, scanning]
topicTags: [security]
---

Scan the repository for credentials, API keys, tokens, private keys, and connection strings committed into source, then report each hit by location without disclosing the full secret.

## Step 1 — Establish scope and ecosystem

Identify the project layout and skip generated and vendored directories (dependency folders, build output, lockfiles where appropriate). Note which manifest is present so you can recognize ecosystem-specific config files that often hold secrets:

- `package.json`: `.env` files, JS/TS config modules.
- `requirements.txt` or `pyproject.toml`: settings modules, `.env`.
- `composer.json`: framework config and environment files.
- `pom.xml` or `build.gradle`: properties and resource files.
- `go.mod`: config and environment files.

## Step 2 — Scan

Search tracked text files for high-signal patterns: access-key-style identifiers, long hex or base64 tokens, `password`/`secret`/`apikey` assignments with literal values, PEM private-key headers, bearer tokens, and database connection strings with embedded credentials. Prefer scanning version-controlled content so you catch what would ship.

## Step 3 — Report

For each candidate, output the `file:line`, the kind of secret suspected, and a masked preview (show only a few leading characters, redact the rest). Never print a full secret value. Flag likely false positives (test fixtures, examples) separately, and recommend rotation for anything that appears to be a live credential. Summarize total findings by kind.
