---
kind: rule
id: action-manifest
name: Action Manifest
description: Follow action and app manifest conventions; declare inputs and annotations explicitly.
activation: { mode: always }
tags: [app-builder, manifest, conventions]
topicTags: []
overridable: true
---

Describe every action in the app manifest with explicit inputs, runtime version, and annotations rather than relying on defaults. Declare whether an action is web-accessible, whether it requires authentication, and set `final` on inputs that must not be overridable. A precise manifest is the contract the platform deploys against and the documentation the next developer reads.

Keep the manifest and code in sync: each action's declared inputs should match what `main` consumes, and sequences should be composed in the manifest, not improvised in code.

Good:

```yaml
actions:
  getProduct:
    function: actions/getProduct/index.js
    runtime: nodejs:18
    inputs:
      apiKey: $SERVICE_API_KEY
    annotations:
      require-adobe-auth: true
      final: true
```

Bad:

```yaml
# undeclared inputs, no runtime, no auth annotation
actions:
  getProduct:
    function: actions/getProduct/index.js
```
