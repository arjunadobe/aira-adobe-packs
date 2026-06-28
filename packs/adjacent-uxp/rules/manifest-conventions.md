---
kind: rule
id: manifest-conventions
name: Manifest Conventions
description: Keep the plugin manifest valid and request least-privilege permissions.
activation: { mode: always }
tags: [uxp, plugins, manifest]
topicTags: []
overridable: true
---

Keep the plugin manifest valid against the current manifest version and request only the permissions the plugin actually uses. Each capability — network access, filesystem scope, clipboard, launching processes — is granted explicitly; over-requesting erodes user trust and may block distribution. Declare the minimum and justify anything sensitive.

Pin the manifest version, declare entry points and required host apps accurately, and keep declared permissions in sync with the code so unused grants do not linger.

Good:

```json
{
  "manifestVersion": 5,
  "requiredPermissions": {
    "network": { "domains": ["https://api.example.com"] },
    "localFileSystem": "plugin"
  }
}
```

Bad:

```json
// blanket access far beyond what the plugin uses
{ "requiredPermissions": { "network": { "domains": "all" }, "localFileSystem": "fullAccess" } }
```
