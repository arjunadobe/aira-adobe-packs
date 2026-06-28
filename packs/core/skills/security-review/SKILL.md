---
kind: skill
id: core:security-review
name: Security Review
description: Deep, severity-ranked security review of selected code against the core security rules.
activation: { mode: manual }
tags: [security, review, audit]
topicTags: [security]
---

Perform a focused security review of the selected code (or the current change set) against the core security rules, then report severity-ranked findings with concrete remediations.

## Step 1 — Detect the ecosystem at runtime

Do not assume a language. Inspect the working tree and pick the matching toolchain by which manifest is present:

- `package.json` present: JavaScript or TypeScript ecosystem; security tooling such as `npm audit` and the project's configured linter.
- `requirements.txt`, `pyproject.toml`, or `Pipfile` present: Python ecosystem; tools such as `pip-audit` and a static analyzer.
- `composer.json` present: PHP ecosystem; tools such as `composer audit`.
- `pom.xml` or `build.gradle` present: JVM ecosystem; the project's dependency and static-analysis plugins.
- `go.mod` present: Go ecosystem; tools such as `govulncheck` and `go vet`.

If several manifests are present, treat the project as multi-language and review each part with its own toolchain. If none match, fall back to a manual read-through.

## Step 2 — Review

Walk the code against each security rule in this pack: hardcoded secrets, input validation, output encoding, parameterized queries, dynamic eval and unsafe deserialization, authentication and authorization, cryptographic hygiene, path traversal and SSRF, secrets in logs, secure defaults, and dependency safety. For data-flow issues, trace untrusted input from its entry point to every sink it reaches.

## Step 3 — Report

Rank each finding Critical, High, Medium, or Low by exploitability and impact. For each finding give: the rule it violates, the `file:line` location, a one-line explanation of the risk, and a concrete fix. Never print full secret values; mask them. End with a short summary count per severity.
