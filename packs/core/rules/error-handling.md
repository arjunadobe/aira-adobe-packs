---
kind: rule
id: error-handling
name: Handle Errors Deliberately
description: Handle or propagate errors with context, never swallow them silently, and always release resources.
activation: { mode: always }
tags: [engineering, error-handling, reliability]
topicTags: []
overridable: true
---

Every error path is a real path. Either handle an error meaningfully or propagate it with added context that explains what operation failed; never catch an error and discard it. A silent catch hides defects until they surface far from their cause.

Release resources deterministically on both success and failure: close files, sockets, and database handles in a `finally` block or an equivalent scope guard. Catch only the errors you can act on, and let the rest bubble up to a layer that can decide.

Good:

```js
try {
  await writeReport(data);
} catch (err) {
  throw new Error(`writeReport failed for ${data.id}: ${err.message}`, { cause: err });
} finally {
  await handle.close();
}
```

Bad:

```js
try { await writeReport(data); } catch (e) {} // failure vanishes
```
