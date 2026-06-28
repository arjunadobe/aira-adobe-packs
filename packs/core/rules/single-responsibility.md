---
kind: rule
id: single-responsibility
name: Single Responsibility
description: Keep units small and focused on one responsibility, with reasonable size ceilings.
activation: { mode: always }
tags: [engineering, design, maintainability]
topicTags: []
overridable: true
---

Give each function, class, and module a single, clearly stated responsibility. A unit that does one thing is easier to name, test, reuse, and change. When a function mixes input parsing, business logic, and output formatting, split it so each concern stands alone.

Watch size as a signal, not a rule: when a function grows past what fits on a screen or a file accumulates unrelated concerns, extract cohesive pieces into well-named helpers. Refactor toward small units before adding more behavior to a large one.

Good:

```js
function parseOrder(raw) { /* validation only */ }
function priceOrder(order) { /* pricing only */ }
function renderInvoice(order) { /* formatting only */ }
```

Bad:

```js
function handleOrder(raw) {
  // parses, validates, prices, charges, emails, and renders in one body
}
```
