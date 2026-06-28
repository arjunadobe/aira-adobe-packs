---
kind: rule
id: dry-no-dead-code
name: No Duplication or Dead Code
description: Avoid copy-paste duplication and remove unreachable or unused code.
activation: { mode: always }
tags: [engineering, maintainability, cleanup]
topicTags: []
overridable: true
---

Express each piece of knowledge once. When the same logic appears in several places, extract it into a shared function so a fix or change lands in one spot instead of many. Be pragmatic: a little repetition is better than a wrong abstraction, but copy-paste blocks that evolve together belong in one place.

Remove dead code: unreachable branches, unused functions, parameters that are never read, and feature flags that can no longer be true. Dead code misleads readers about what runs and quietly rots. Version history keeps anything you might want back.

Good:

```js
function toCents(amount) { return Math.round(amount * 100); }
// reused everywhere a money value is normalized
```

Bad:

```js
// the same rounding logic pasted in five handlers, drifting apart over time
const cents = Math.round(amount * 100);
```
