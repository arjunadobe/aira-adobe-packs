---
kind: command
id: eds:create-block
name: Create Block
description: Scaffold a new Edge Delivery Services block.
activation: { mode: manual }
tags: [eds, blocks, scaffold]
topicTags: []
overridable: true
---

Scaffold a new Edge Delivery Services block. Invoke the `eds:create-block` skill, passing the desired block name (lowercase, hyphenated) if the user supplied one; otherwise ask for it first.

The skill creates `blocks/<name>/<name>.js` with a `decorate(block)` skeleton that reads the block's rows and cells, and `blocks/<name>/<name>.css` with scoped class hooks, then shows the author how to add the block as a document table. Confirm the result satisfies the `no-build-step`, `block-structure`, and `performance-budget` rules.
