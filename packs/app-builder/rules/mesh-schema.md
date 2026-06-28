---
kind: rule
id: mesh-schema
name: Mesh Schema
description: Keep API Mesh sources and the mesh schema valid and minimal.
activation: { mode: always }
tags: [app-builder, api-mesh, schema]
topicTags: []
overridable: true
---

Keep the API Mesh configuration valid and lean. Include only the sources the mesh actually serves, expose only the fields consumers need, and validate the composed schema before deploying. A bloated mesh widens the attack surface, slows resolution, and makes the unified schema hard to reason about.

Namespace sources to avoid type collisions, apply transforms to rename or prune rather than leaking every upstream field, and keep credentials for sources in environment configuration, not the mesh file.

Good:

```json
{
  "sources": [
    { "name": "catalog", "handler": { "openapi": { "source": "./catalog.json" } } }
  ],
  "transforms": [{ "prune": { "type": ["InternalAuditLog"] } }]
}
```

Bad:

```json
// every upstream source and field exposed, no transforms, secrets inline
{ "sources": [ { "name": "all", "handler": { "openapi": { "apiKey": "abc123" } } } ] }
```
