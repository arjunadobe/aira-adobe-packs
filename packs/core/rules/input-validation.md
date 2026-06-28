---
kind: rule
id: input-validation
name: Validate All External Input
description: Validate and sanitize every piece of external input at the trust boundary using allow-lists rather than deny-lists.
activation: { mode: always }
tags: [security, validation, input]
topicTags: [security]
overridable: false
---

Treat all input that crosses a trust boundary as hostile: request bodies, query parameters, headers, uploaded files, environment values, and responses from upstream services. Validate type, length, format, and range at the boundary before the data reaches business logic, and reject anything that does not conform.

Prefer allow-lists (accept only known-good shapes) over deny-lists (block known-bad patterns), because attackers find encodings and variants you did not enumerate. Normalize input once, then validate the normalized form so checks cannot be bypassed with alternate encodings.

Good:

```js
const ROLES = new Set(['viewer', 'editor', 'admin']);
if (!ROLES.has(role)) return reject('invalid role');
```

Bad:

```js
// blocks one bad value, accepts everything else unchecked
if (role === 'superuser') return reject('invalid role');
```
