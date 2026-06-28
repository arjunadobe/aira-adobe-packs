---
kind: command
id: core:dependency-audit
name: Dependency Audit
description: Detect the ecosystem and run its dependency audit tool, summarizing critical and high findings.
activation: { mode: manual }
tags: [security, dependencies]
topicTags: [security]
---

Audit the project's third-party dependencies for known vulnerabilities.

This command invokes the `core:dependency-audit` skill. It detects the ecosystem from the present manifest and runs the matching audit tool (`npm audit`, `pip-audit`, `composer audit`, the JVM dependency-check plugin, or `govulncheck`) in report-only mode, auditing each ecosystem when several are present.

Expected output: findings grouped by severity, Critical and High first, each listing the package, installed version, vulnerability summary, and recommended fixed version or mitigation, with a direct-versus-transitive note and a count per severity.
