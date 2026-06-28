---
kind: command
id: core:secret-scan
name: Secret Scan
description: Scan the working tree for hardcoded secrets and report locations without exposing full values.
activation: { mode: manual }
tags: [security, secrets]
topicTags: [security]
---

Scan the repository for hardcoded credentials, API keys, tokens, private keys, and connection strings.

This command invokes the `core:secret-scan` skill. It scopes the scan to tracked source, skips generated and vendored directories, and searches for high-signal secret patterns.

Expected output: a list of candidate secrets by `file:line` and suspected kind, each shown with a masked preview only. Likely false positives are flagged separately, live-looking credentials carry a rotation recommendation, and the run ends with a count by kind. Full secret values are never printed.
