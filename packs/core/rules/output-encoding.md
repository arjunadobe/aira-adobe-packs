---
kind: rule
id: output-encoding
name: Context-Aware Output Encoding
description: Encode data for the exact sink it flows into (HTML, JS, SQL, shell, LDAP) to prevent injection.
activation: { mode: always }
tags: [security, encoding, injection]
topicTags: [security]
overridable: false
---

Injection happens when data is interpreted as code by a downstream sink. Encode or escape every value for the specific context it enters: HTML body, HTML attribute, JavaScript, URL, SQL, OS shell, LDAP filter, or XML. The correct escaping differs per context, so apply it at the point of output, not once at input.

Wherever a safer construct exists, use it instead of manual escaping: parameterized queries for databases, argument arrays for subprocesses, and templating engines that auto-escape by default. Reserve manual encoding for sinks that offer no structured API.

Good:

```js
element.textContent = userName; // browser escapes for you
```

Bad:

```js
element.innerHTML = '<span>' + userName + '</span>'; // script injection
```
