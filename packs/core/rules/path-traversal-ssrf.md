---
kind: rule
id: path-traversal-ssrf
name: Guard Against Path Traversal and SSRF
description: Canonicalize and allow-list file paths and outbound URLs to block traversal and server-side request forgery.
activation: { mode: always }
tags: [security, ssrf, path-traversal, files]
topicTags: [security]
overridable: false
---

When a file path is derived from input, resolve it to its canonical absolute form and confirm it stays inside an intended base directory before opening it. Reject any path containing traversal sequences or absolute roots. Never pass user input straight into a filesystem call.

When a URL or host is derived from input, validate it against an allow-list of permitted destinations and reject requests to internal, loopback, link-local, and cloud-metadata addresses. This prevents server-side request forgery that turns your service into a proxy into the internal network.

Good:

```js
const full = path.resolve(BASE_DIR, name);
if (!full.startsWith(BASE_DIR + path.sep)) return reject('path outside base');
```

Bad:

```js
fs.readFile(path.join(BASE_DIR, name)); // name = '../../etc/passwd' escapes BASE_DIR
```
