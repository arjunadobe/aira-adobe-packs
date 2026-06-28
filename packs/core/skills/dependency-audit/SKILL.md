---
kind: skill
id: core:dependency-audit
name: Dependency Audit
description: Detect the project ecosystem and run its dependency audit tool, summarizing critical and high findings.
activation: { mode: manual }
tags: [security, dependencies, audit]
topicTags: [security]
---

Audit the project's third-party dependencies for known vulnerabilities by detecting the ecosystem at runtime and running its native audit tool.

## Step 1 — Detect the ecosystem

Choose the audit tool by which manifest is present; never assume a single language:

- `package.json`: run the JS/TS audit (`npm audit`, or the equivalent for the detected package manager via its lockfile).
- `requirements.txt`, `pyproject.toml`, or `Pipfile`: run `pip-audit`.
- `composer.json`: run `composer audit`.
- `pom.xml` or `build.gradle`: run the JVM dependency-check plugin the project provides.
- `go.mod`: run `govulncheck`.

If multiple manifests are present, audit each ecosystem in turn. If none is found, report that no supported manifest was detected and stop.

## Step 2 — Run and parse

Run the tool in report-only mode so it does not modify the lockfile. Capture its output and parse the advisories, focusing on severity, the affected package and version, and whether a fixed version exists.

## Step 3 — Report

Summarize findings grouped by severity, listing Critical and High first. For each, give the package, the installed version, the vulnerability summary, and the recommended fixed version or mitigation. Note any direct-versus-transitive distinction so the team knows whether they can upgrade directly. End with a count per severity.
