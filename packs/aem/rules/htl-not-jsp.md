---
kind: rule
id: htl-not-jsp
name: HTL Not JSP
description: Author components in HTL, not JSP.
activation: { mode: always }
tags: [aem, components, templates]
topicTags: []
overridable: true
---

Author AEM component markup in HTL (the HTML Template Language). HTL is the modern, secure templating system: it enforces context-aware escaping by default and cleanly separates presentation from logic. Do not write new components in JSP, which allows arbitrary Java in the view and bypasses HTL's safety guarantees.

Keep templates declarative — bind to a Sling Model via `data-sly-use` and render values through expressions, letting HTL pick the right escaping for each context.

Good:

```html
<sly data-sly-use.model="com.example.HeroModel"></sly>
<h1>${model.title}</h1>
```

Bad:

```jsp
<%-- JSP with inline Java in the view, no automatic escaping --%>
<h1><%= currentNode.getProperty("title").getString() %></h1>
```
