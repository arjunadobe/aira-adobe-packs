---
kind: skill
id: eds:doc-to-block
name: Document Table to Block
description: Translate an authored document table into a block's decorate logic.
activation: { mode: manual }
tags: [eds, blocks, authoring]
topicTags: []
overridable: true
---

Authors create blocks as tables in a document. The header row holds the block name; each following row becomes a unit of content, and each cell in a row is rendered into the DOM as a child element. Use this skill to map that structure onto `decorate(block)` logic.

Steps:

1. Identify the block name from the table's header row; it determines the folder and file names.
2. Inspect the body rows and decide what each row represents (a card, a slide, a key/value pair).
3. Inspect the cells per row and decide the role of each column (image, heading, body, link).
4. Write `decorate(block)` to iterate `block.children` as rows and `row.children` as cells, then rebuild the markup with semantic elements and class hooks.
5. Validate against the block-structure, semantic-markup, and images rules.

Worked example. The author writes:

| Promo                    |                          |
| ------------------------ | ------------------------ |
| ![banner](/media/a.png)  | Spring sale now on       |

Mapping to decorate logic:

```js
// blocks/promo/promo.js
export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [media, text] = row.children;
    media.classList.add('promo-media');
    const heading = document.createElement('h2');
    heading.textContent = text.textContent.trim();
    text.replaceChildren(heading);
    text.classList.add('promo-body');
  });
}
```

The first cell carried an image and stays as media; the second cell's text becomes a semantic heading.
