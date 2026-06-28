---
kind: rule
id: secrets-handling
name: Secrets Handling
description: Keep API keys and credentials out of source; use environment variables or a secret store.
activation: { mode: always }
tags: [security, secrets]
topicTags: [security]
overridable: true
---

Never commit API keys, tokens, passwords, or private keys to source control. Read them at runtime from environment variables or a managed secret store, and keep local credential files out of the repository with ignore rules. Provide a documented example file with placeholder values instead of real ones.

If a secret is ever committed, rotate it; removing it from a later commit does not make it safe. Scope credentials narrowly and prefer short-lived tokens.

Good:

```js
const apiKey = process.env.SERVICE_API_KEY;
```

Bad:

```js
const apiKey = 'put-your-real-key-here'; // a literal secret committed to source
```
