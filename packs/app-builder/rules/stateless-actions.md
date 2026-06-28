---
kind: rule
id: stateless-actions
name: Stateless Actions
description: Runtime actions are stateless; persist via the State and Files SDK, not local disk.
activation: { mode: always }
tags: [app-builder, runtime, architecture]
topicTags: []
overridable: true
---

Treat each runtime action as stateless and ephemeral. Containers are reused unpredictably and discarded, so anything written to local disk or held in module-level memory can vanish or leak between invocations. Do not rely on the filesystem or globals to carry data across calls.

Persist durable state with the State SDK for key-value data and the Files SDK for blobs. Pass request-scoped data through parameters and return values, and make actions idempotent where possible.

Good:

```js
const stateLib = require('@adobe/aio-lib-state');
const state = await stateLib.init();
await state.put('lastRun', Date.now()); // durable, shared store
```

Bad:

```js
// local disk does not persist across invocations
require('fs').writeFileSync('/tmp/lastRun', Date.now().toString());
```
