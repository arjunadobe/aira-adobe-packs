---
kind: rule
id: output-escaping
name: Output Escaping
description: Escape all output in templates to prevent injection.
activation: { mode: always }
tags: [commerce, security, templates]
topicTags: [security]
overridable: true
---

Escape every dynamic value rendered in templates, using the escaper helper appropriate to the context: HTML, HTML attribute, URL, JavaScript, or CSS. Never echo raw variables, request data, or stored content directly into markup. Output escaping is the last line of defense against cross-site scripting.

Choose the escaper by where the value lands, not by where it came from. Treat all dynamic content as untrusted, including data loaded from the database.

Good:

```php
<span><?= $block->escapeHtml($customerName) ?></span>
<a href="<?= $block->escapeUrl($link) ?>">link</a>
```

Bad:

```php
// raw value echoed into HTML — XSS vector
<span><?= $customerName ?></span>
```
