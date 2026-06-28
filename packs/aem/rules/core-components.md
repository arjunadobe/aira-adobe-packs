---
kind: rule
id: core-components
name: Core Components
description: Build on and extend Core Components rather than reinventing them.
activation: { mode: always }
tags: [aem, components, reuse]
topicTags: []
overridable: true
---

Build on the standard AEM Core Components instead of writing equivalents from scratch. They are maintained, accessible, versioned, and tested. Extend them through the sling resource superType mechanism and proxy components, overriding only the markup or model behavior you actually need.

Reserve fully custom components for genuinely novel requirements. Reuse first; specialize narrowly; inherit the upstream fixes and accessibility work for free.

Good:

```json
// proxy component inheriting the Core Component
{
  "sling:resourceSuperType": "core/wcm/components/teaser/v2/teaser",
  "jcr:title": "Brand Teaser"
}
```

Bad:

```text
// hand-rolling a teaser, title, and navigation from scratch,
// duplicating accessibility and behavior the Core Components already provide
```
