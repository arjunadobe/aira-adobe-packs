---
kind: rule
id: secure-defaults
name: Secure Defaults
description: Fail closed and ship production without debug endpoints or verbose error disclosure.
activation: { mode: always }
tags: [security, configuration, hardening]
topicTags: [security]
overridable: false
---

Default to the safe state. When a check cannot complete, an unexpected condition arises, or configuration is missing, fail closed by denying the action rather than letting it through. New features and new routes should start locked down and be opened deliberately.

In production, disable debug consoles, test backdoors, directory listings, and stack-trace disclosure. Return a generic error message to the caller and keep the detailed diagnostic in server-side logs. Verbose errors hand attackers a map of your internals.

Good:

```js
catch (err) {
  log.error(err); // detail stays server-side
  res.status(500).send('Internal error');
}
```

Bad:

```js
catch (err) {
  res.status(500).send(err.stack); // leaks paths, versions, internals
}
```
