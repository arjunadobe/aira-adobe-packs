---
kind: rule
id: clientlib-categories
name: Clientlib Categories
description: Organize client libraries by category with correct dependencies.
activation: { mode: always }
tags: [aem, performance, clientlibs]
topicTags: [performance]
overridable: true
---

Organize CSS and JavaScript into client libraries with clear, purpose-named categories, and declare dependencies and embeds explicitly so the framework resolves load order and avoids duplication. Load only the categories a page needs rather than one monolithic bundle, and let the dependency graph — not manual script tags — determine inclusion.

Use embeds to compose shared code once, mark libraries for minification, and keep author-only and publish libraries separate.

Good:

```text
# .content.xml for a clientlib
categories="[mysite.components]"
dependencies="[mysite.base]"
```

Bad:

```html
<!-- bypassing clientlibs with hand-placed tags; no dependency resolution -->
<script src="/etc/designs/mysite/all-the-js.js"></script>
```
