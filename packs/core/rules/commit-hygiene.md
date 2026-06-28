---
kind: rule
id: commit-hygiene
name: Commit Hygiene
description: Make clear, scoped commits that each capture one logical change, and never commit secrets.
activation: { mode: always }
tags: [engineering, version-control, workflow]
topicTags: []
overridable: true
---

Each commit should capture one logical change with a clear, scoped message: a concise summary line stating what changed and why, and detail in the body when the reasoning is not obvious. Avoid mixing an unrelated refactor, a formatting sweep, and a feature into a single commit, since that makes review and rollback painful.

Never commit secrets, credentials, large binaries, or generated artifacts. Review the diff before committing, keep build output and local config out via ignore rules, and if a secret is ever committed, rotate it rather than only deleting it.

Good:

```text
fix(auth): reject expired refresh tokens

Tokens past their expiry were still accepted because the check
compared against issue time. Compare against expiry instead.
```

Bad:

```text
stuff   # mixes a feature, a reformat, and a committed .env
```
