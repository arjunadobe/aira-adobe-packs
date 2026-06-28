---
kind: rule
id: no-hardcoded-secrets
name: No Hardcoded Secrets
description: Never embed credentials, API keys, tokens, or connection strings in source; load them from environment variables or a secret manager.
activation: { mode: always }
tags: [security, secrets, configuration]
topicTags: [security]
overridable: false
---

Never place credentials, API keys, access tokens, private keys, or full connection strings directly in source code, configuration committed to version control, or test fixtures. Anything checked into history is effectively public and permanent. Read secrets at runtime from environment variables or a dedicated secret manager, and keep sample config files free of real values.

Provide a documented list of required variables (for example an `.env.example` with empty placeholders) so the application fails fast with a clear message when a secret is missing, rather than falling back to a baked-in default.

Good:

```js
const apiKey = process.env.PAYMENTS_API_KEY;
if (!apiKey) throw new Error('PAYMENTS_API_KEY is not set');
```

Bad:

```js
const apiKey = 'put-your-real-key-here'; // a literal secret committed to source
```
