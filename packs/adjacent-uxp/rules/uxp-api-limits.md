---
kind: rule
id: uxp-api-limits
name: UXP API Limits
description: Use UXP storage APIs; do not assume Node fs or unrestricted filesystem access.
activation: { mode: always }
tags: [uxp, plugins, storage]
topicTags: []
overridable: true
---

UXP is not Node. Do not assume `require('fs')`, raw paths, or unrestricted disk access exist. Read and write through the UXP storage APIs, which mediate access via entry objects and folders the user or plugin is permitted to touch. Use the plugin data folder for private storage and the file picker for user-chosen locations.

File operations are asynchronous and permission-scoped; design around entries and tokens rather than string paths, and never hardcode absolute filesystem paths.

Good:

```js
const fs = require('uxp').storage.localFileSystem;
const folder = await fs.getDataFolder();
const file = await folder.createFile('state.json', { overwrite: true });
await file.write(JSON.stringify(data));
```

Bad:

```js
// Node fs and absolute paths are not available in UXP
require('fs').writeFileSync('/Users/me/state.json', JSON.stringify(data));
```
