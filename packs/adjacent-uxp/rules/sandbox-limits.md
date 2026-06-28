---
kind: rule
id: sandbox-limits
name: Sandbox Limits
description: Respect the UXP sandbox; avoid disallowed APIs.
activation: { mode: always }
tags: [uxp, plugins, security]
topicTags: [security]
overridable: true
---

Write to the UXP sandbox, not the open web platform. Many browser and Node globals are absent or restricted: there is no unrestricted DOM, no arbitrary `eval`, no direct socket access, and no implicit filesystem. Use the sanctioned UXP and host APIs, and feature-detect rather than assuming a capability is present.

Do not try to defeat the sandbox with dynamic code execution or undocumented globals; such code breaks across host versions and fails review. Stay within documented, permissioned APIs and degrade gracefully when a capability is unavailable.

Good:

```js
const uxp = require('uxp');
if (uxp.shell && uxp.shell.openExternal) {
  await uxp.shell.openExternal('https://example.com');
}
```

Bad:

```js
// dynamic code execution and raw web APIs are disallowed in the sandbox
eval(downloadedCode);
new WebSocket('ws://example.com');
```
