---
kind: command
id: eds:doc-to-block
name: Document Table to Block
description: Translate an authored document table into block decorate logic.
activation: { mode: manual }
tags: [eds, blocks, authoring]
topicTags: []
overridable: true
---

Translate an authored document table into a working block. Invoke the `eds:doc-to-block` skill, passing the table the author wrote (header row = block name, following rows = content).

The skill identifies the block name from the header row, decides the role of each row and cell, and writes a `decorate(block)` that iterates `block.children` as rows and `row.children` as cells, rebuilding semantic markup. Confirm the result satisfies the `block-structure`, `semantic-markup`, and `images` rules.
