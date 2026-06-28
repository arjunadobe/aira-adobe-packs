---
kind: command
id: core:security-review
name: Security Review
description: Run a deep, severity-ranked security review of the current code against the core security rules.
activation: { mode: manual }
tags: [security, review]
topicTags: [security]
---

Run a deep security review of the selected code or current change set.

This command invokes the `core:security-review` skill, delegating to the `core:security-auditor` subagent for a read-only deep pass. It detects the project ecosystem at runtime, reviews against every core security rule, and traces untrusted input to its sinks.

Expected output: severity-ranked findings (Critical, High, Medium, Low), each with the rule violated, a `file:line` location, the risk, and a concrete remediation, followed by a count per severity. Secret values are masked and never printed in full.
