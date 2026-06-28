---
kind: rule
id: no-secrets-in-logs
name: No Secrets or PII in Logs
description: Never write secrets, tokens, or personal data to logs; redact sensitive fields before emitting.
activation: { mode: always }
tags: [security, logging, privacy, pii]
topicTags: [security]
overridable: false
---

Logs are widely replicated, retained, and read by many people and systems, so treat them as a low-trust sink. Never log passwords, API keys, session tokens, full payment details, or personal data. Be careful with whole-object dumps and serialized request or error payloads, which often carry secrets in nested fields.

Redact or mask sensitive fields before they reach the logger, ideally with a central allow-list of loggable fields or a serializer that strips known-sensitive keys. Log a stable identifier or a hash instead of the raw value when you need to correlate events.

Good:

```js
log.info('login ok', { userId: user.id }); // identifier only
```

Bad:

```js
log.info('login ok', { user, token }); // leaks credentials into logs
```
