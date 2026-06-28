---
kind: rule
id: block-structure
name: Block Structure
description: A block exports a default decorate function that reads its own DOM rows with no global side effects.
activation: { mode: always }
tags: [eds, blocks, architecture]
topicTags: []
overridable: true
---

Every block is a module at `blocks/<name>/<name>.js` whose default export is `decorate(block)`. The function receives the block's root element and reads its own content from the rows and cells the author created. Keep all logic scoped to that element. Do not register global listeners, mutate `document` outside the block, or rely on module-level state shared across blocks.

Read structure from the DOM rather than assuming fixed indexes blindly: iterate the rows, pull the cells you need, and rebuild the markup the block should render. Return nothing; mutate the passed element in place.

Good:

```js
// blocks/cards/cards.js
export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const [media, text] = row.children;
    media.classList.add('cards-media');
    text.classList.add('cards-body');
  });
}
```

Bad:

```js
// blocks/cards/cards.js
const cache = []; // module-level state leaks across blocks
export function render() { // not a default export named decorate
  document.body.addEventListener('click', () => {}); // global side effect
}
```
