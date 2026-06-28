---
kind: rule
id: semantic-markup
name: Semantic Markup
description: Use semantic HTML, alt text, correct heading order, and real interactive elements.
activation: { mode: always }
tags: [eds, accessibility, html]
topicTags: [a11y]
overridable: true
---

Build blocks from semantic HTML so the page is accessible and machine-readable. Use real elements for their meaning: `<button>` for actions, `<a>` for navigation, `<nav>`, `<header>`, `<main>`, and `<footer>` for landmarks, and lists for lists. Never attach click handlers to a generic `<div>` to fake a control; it loses keyboard focus, roles, and assistive-technology support.

Give every meaningful image an `alt` attribute. Keep heading order correct and sequential — do not skip levels — so the document outline is coherent. Prefer native semantics over ARIA when a native element already conveys the role.

Good:

```js
export default function decorate(block) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'Show more';
  btn.addEventListener('click', expand);
  block.append(btn);
}
```

Bad:

```js
export default function decorate(block) {
  const fake = document.createElement('div'); // not focusable, no role
  fake.onclick = expand; // keyboard users cannot reach this
  block.append(fake);
}
```
