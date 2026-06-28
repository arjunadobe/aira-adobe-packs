---
kind: rule
id: lean-deps
name: Lean Dependencies
description: Avoid heavy libraries, prefer platform APIs, and keep per-block JavaScript small.
activation: { mode: always }
tags: [eds, performance, dependencies]
topicTags: []
overridable: true
---

Reach for the platform before reaching for a library. Modern browsers ship `fetch`, `IntersectionObserver`, `URL`, `URLSearchParams`, template literals, and rich DOM APIs that cover most block needs without a single added kilobyte. A heavy utility or UI library pulled in for one helper costs the user download, parse, and execution time on every visit.

Keep each block's JavaScript small and focused. If you need a small helper, write the few lines inline rather than importing a general-purpose package. Measure the cost of any dependency against the performance budget before accepting it.

Good:

```js
// Native APIs, zero dependencies
const res = await fetch('/data/items.json');
const items = await res.json();
const params = new URLSearchParams(window.location.search);
```

Bad:

```js
// Heavy libraries for trivial work
import _ from 'lodash';        // hundreds of KB for one map
import axios from 'axios';     // fetch already does this
const first = _.first(items);
```
