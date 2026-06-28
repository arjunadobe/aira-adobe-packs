---
kind: rule
id: secrets-via-env
name: Secrets Via Env
description: Read secrets from environment, never hardcode them in actions.
activation: { mode: always }
tags: [app-builder, security, secrets]
topicTags: [security]
overridable: true
---

Supply secrets to runtime actions through environment configuration and default action inputs, not literals in the source. Define them in your local environment file (kept out of version control) and map them to action inputs in the app config, so the values are injected at deploy time and never committed.

Reference secrets from the action params the platform provides; do not log them or echo them in responses.

Good:

```yaml
# app config maps an env value into the action input
inputs:
  apiKey: $SERVICE_API_KEY
```

```js
function main(params) { const key = params.apiKey; /* ... */ }
```

Bad:

```js
// secret hardcoded into the deployed action
function main(params) { const key = 'put-your-real-key-here'; }
```
