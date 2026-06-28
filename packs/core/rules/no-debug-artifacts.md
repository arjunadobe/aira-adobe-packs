---
kind: rule
id: no-debug-artifacts
name: No Debug Artifacts
description: Remove leftover debug prints, breakpoints, and commented-out blocks before committing.
activation: { mode: always }
tags: [engineering, hygiene, cleanup]
topicTags: []
overridable: true
---

Strip temporary debugging aids before committing: ad-hoc print statements, breakpoint or debugger directives, scratch variables, and verbose trace output added while investigating. They clutter output, can leak internal detail, and signal unfinished work. Use the project's logger at an appropriate level for anything that should stay.

Delete commented-out code rather than committing it. Version control already preserves the old version, so dead blocks left "just in case" only add confusion about what is live.

Good:

```js
log.debug('cache miss', { key }); // intentional, leveled logging
```

Bad:

```js
console.log('HERE 3', obj); // debugger;
// const old = legacyCompute(x);
```
