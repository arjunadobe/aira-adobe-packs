---
kind: rule
id: tests-required
name: Ship Logic With Tests
description: New logic ships with tests covering the happy path and at least one edge or error case.
activation: { mode: always }
tags: [engineering, testing, quality]
topicTags: [testing]
overridable: true
---

New or changed logic ships with automated tests in the same change. Cover the expected happy path plus at least one edge or error case: empty input, a boundary value, an invalid argument, or a failure of a dependency. Tests document intended behavior and guard against regressions as the code evolves.

Write tests against observable behavior and public contracts, not private internals, so they survive refactors. Keep them deterministic and independent of each other; a test that depends on order, wall-clock time, or live network is a flaky test.

Good:

```js
test('divide handles zero divisor', () => {
  expect(() => divide(1, 0)).toThrow('divide by zero');
});
```

Bad:

```js
// only the trivial case is covered; the error branch never runs in tests
test('divide works', () => expect(divide(6, 2)).toBe(3));
```
