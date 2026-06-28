---
kind: rule
id: sling-models
name: Sling Models
description: Back components with Sling Models; keep business logic out of markup.
activation: { mode: always }
tags: [aem, components, architecture]
topicTags: []
overridable: true
---

Back each component with a Sling Model that adapts the request or resource and exposes ready-to-render values through getters. Keep all business logic — lookups, formatting, conditionals, service calls — in the model, so the template only binds and displays. This makes logic unit-testable and keeps HTL declarative.

Use annotation-based injection for resource properties and services, and expose a small, intention-revealing API rather than raw nodes.

Good:

```java
@Model(adaptables = Resource.class)
public class HeroModel {
    @ValueMapValue private String title;
    public String getTitle() { return title; }
}
```

Bad:

```html
<!-- business logic crammed into the template -->
<h1>${resource.valueMap['title'] == '' ? 'Untitled' : resource.valueMap['title']}</h1>
```
