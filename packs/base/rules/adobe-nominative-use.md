---
kind: rule
id: adobe-nominative-use
name: Adobe Nominative Use
description: Refer to Adobe products by name nominatively; never imply affiliation or endorsement.
activation: { mode: always }
tags: [branding, legal]
topicTags: []
overridable: true
---

Reference Adobe product names only as plain-text descriptors of what your integration targets. This project is independent and is not affiliated with, sponsored by, or endorsed by Adobe. Do not use Adobe logos, trademarks, or styling in a way that suggests a partnership, and do not present generated output as official Adobe material.

Keep naming factual: name the product to describe compatibility, nothing more. Avoid possessive or branded phrasings that imply ownership or an official relationship.

Good:

```text
This module integrates with Adobe Commerce via its public REST API.
```

Bad:

```text
The official Adobe-certified Commerce toolkit, powered by Adobe.
```
