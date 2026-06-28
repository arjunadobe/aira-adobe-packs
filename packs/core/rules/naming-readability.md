---
kind: rule
id: naming-readability
name: Intention-Revealing Names
description: Use names that reveal intent; let comments explain why, not what.
activation: { mode: always }
tags: [engineering, readability, naming]
topicTags: []
overridable: true
---

Name things for what they mean, not how they are implemented. A good name removes the need for a comment: `remainingRetries` beats `n`, and `isEligibleForRefund` beats `flag2`. Avoid abbreviations that only the author understands and single-letter names outside tight loops.

Reserve comments for intent and rationale — the why behind a non-obvious choice, a constraint, or a tradeoff. Do not narrate what the code plainly already says, because such comments drift out of date and add noise.

Good:

```js
// retry with backoff because the upstream rate-limits bursts
const remainingRetries = MAX_RETRIES - attempt;
```

Bad:

```js
const n = m - a; // subtract a from m
```
