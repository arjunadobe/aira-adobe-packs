---
kind: rule
id: identity-namespaces
name: Identity Namespaces
description: Use correct identity namespaces; keep identities consistent.
activation: { mode: always }
tags: [experience-platform, identity, data]
topicTags: [data]
overridable: true
---

Tag every identity with the correct namespace and apply it consistently across all data sources that describe the same entity. Namespaces are what the identity graph uses to stitch records into a single profile; a mismatched or invented namespace fragments the profile and corrupts segmentation.

Use the standard namespaces (such as email and ECID) where they apply, define a custom namespace only for a genuinely distinct identifier, and mark the primary identity on each schema explicitly.

Good:

```json
{
  "identityMap": {
    "Email": [{ "id": "user@example.com", "primary": true }],
    "ECID": [{ "id": "79653..." }]
  }
}
```

Bad:

```json
// same email sent under inconsistent ad-hoc namespaces — profiles won't stitch
{ "identityMap": { "email_addr": [{ "id": "user@example.com" }] } }
```
