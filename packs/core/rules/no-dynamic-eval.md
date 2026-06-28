---
kind: rule
id: no-dynamic-eval
name: No Dynamic Eval or Untrusted Deserialization
description: Never execute dynamically constructed code or deserialize untrusted data into live objects.
activation: { mode: always }
tags: [security, eval, deserialization]
topicTags: [security]
overridable: false
---

Do not pass untrusted input to dynamic code execution primitives such as `eval`, `Function` constructors, dynamic `require`/`import` of attacker-controlled paths, or shell evaluation. These turn data into code and are a direct path to remote code execution. Replace them with explicit lookups, parsers, or a fixed dispatch table.

Likewise, never deserialize untrusted bytes into live objects with formats that can instantiate arbitrary types or run constructors. Use data-only formats (such as JSON parsed into plain structures) and validate the result against a schema before use.

Good:

```js
const handlers = { start, stop, status };
const fn = handlers[action];
if (fn) fn();
```

Bad:

```js
eval(action + '()'); // arbitrary code execution
```
