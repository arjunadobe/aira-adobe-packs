---
kind: rule
id: performance-budget
name: Performance Budget
description: Keep Core Web Vitals green and protect the Lighthouse-100 budget in every block.
activation: { mode: pathGlob, pathPattern: blocks/** }
tags: [eds, performance, blocks]
topicTags: [performance]
overridable: true
---

Treat a perfect Lighthouse score and green Core Web Vitals as a budget you must not overspend. Each block adds weight, so make every byte and every script earn its place. Defer anything not needed for the first view: lazy-load below-the-fold media and content, and load non-critical block logic only when the block enters the viewport.

Never add render-blocking third-party scripts. Avoid synchronous network calls during decoration, large layout thrashes, and work that delays the largest contentful paint. Measure before and after a change; if a block regresses LCP, CLS, or INP, redesign it.

Good:

```js
// blocks/gallery/gallery.js — defer offscreen work
export default function decorate(block) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { loadGallery(e.target); obs.unobserve(e.target); }
    });
  });
  observer.observe(block);
}
```

Bad:

```js
// blocks/gallery/gallery.js — render-blocking and eager
export default function decorate(block) {
  const s = document.createElement('script');
  s.src = 'https://widgets.example.com/heavy.js'; // blocks render
  document.head.appendChild(s);
}
```
