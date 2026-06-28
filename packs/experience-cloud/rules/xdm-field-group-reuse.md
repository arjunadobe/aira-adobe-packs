---
kind: rule
id: xdm-field-group-reuse
name: XDM Field Group Reuse
description: Reuse standard XDM field groups; avoid bespoke duplicates.
activation: { mode: always }
tags: [experience-platform, xdm, data]
topicTags: [data]
overridable: true
---

Model schemas by composing standard XDM field groups before defining custom ones. The standard groups carry well-known semantics that downstream services, queries, and connectors already understand. Re-creating equivalent fields under a custom group fragments your data, breaks interoperability, and duplicates maintenance.

Add custom field groups only for genuinely organization-specific attributes, and keep them small and clearly named. Map to standard fields wherever an equivalent exists.

Good:

```text
Schema: Customer Profile
  + XDM Individual Profile (standard)
  + Demographic Details (standard)
  + Loyalty Details (custom, org-specific only)
```

Bad:

```text
Schema: Customer Profile
  + MyFirstName, MyLastName, MyEmail (custom duplicates of standard fields)
```
