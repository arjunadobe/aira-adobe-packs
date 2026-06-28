---
kind: rule
id: no-build-step
name: No Build Step
description: Ship vanilla JS and CSS with no bundler, framework, or runtime node_modules.
activation: { mode: always }
tags: [eds, architecture, no-build]
topicTags: []
overridable: true
---

Edge Delivery Services sites run the files you author directly in the browser. There is no compile, transpile, or bundle step, and no runtime `node_modules`. Author plain ES modules and plain CSS. A block lives at `blocks/<name>/<name>.js` and `blocks/<name>/<name>.css`, and the browser loads those files as-is.

Do not introduce a bundler, a framework runtime, a transpiler, or any tooling that rewrites your source before it reaches the browser. If you reach for a build tool to make something work, redesign it to use platform APIs instead. Keep the source you write identical to the source the browser runs.

Good:

```js
// blocks/hero/hero.js — plain ES module, no imports from node_modules
export default function decorate(block) {
  block.classList.add('hero-ready');
}
```

Bad:

```js
// blocks/hero/hero.js — requires a bundler to resolve and transpile
import styled from 'styled-components';
import { jsx } from '@emotion/react'; // pulled from node_modules at build time
```
