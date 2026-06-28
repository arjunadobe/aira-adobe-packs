---
kind: skill
id: eds:create-block
name: Create Block
description: Scaffold a new Edge Delivery Services block with a decorate skeleton and stylesheet.
activation: { mode: manual }
tags: [eds, blocks, scaffold]
topicTags: []
overridable: true
---

Scaffold a new block at `blocks/<name>/` consisting of a JavaScript module and a stylesheet. The block name is lowercase and hyphenated and matches the folder and file names exactly.

Steps:

1. Confirm the block name with the user (lowercase, hyphenated, e.g. `feature-cards`).
2. Create the folder `blocks/<name>/`.
3. Create `blocks/<name>/<name>.js` whose default export is `decorate(block)`. The skeleton iterates the block's rows and cells so the author's table content drives the markup. Add no imports from `node_modules` and no global side effects.
4. Create `blocks/<name>/<name>.css` with class hooks scoped under `.<name>`.
5. Tell the author how to add the block: a table whose header cell is the block name, with one row per item.

JavaScript skeleton:

```js
// blocks/feature-cards/feature-cards.js
export default function decorate(block) {
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    row.classList.add('feature-cards-row');
    cells.forEach((cell, i) => cell.classList.add(`feature-cards-col-${i}`));
  });
}
```

Stylesheet skeleton:

```css
/* blocks/feature-cards/feature-cards.css */
.feature-cards { display: grid; gap: 1rem; }
.feature-cards-row { display: contents; }
```

Row example the author writes in the document:

| Feature Cards |        |
| ------------- | ------ |
| Fast          | No build step keeps pages light. |
| Accessible    | Semantic markup by default.      |

Verify the result against the block-structure, no-build-step, and performance-budget rules.
