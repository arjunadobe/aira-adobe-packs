---
kind: rule
id: consent-and-pii
name: Consent And PII
description: Respect consent; never place unmanaged PII in XDM; namespace and minimize.
activation: { mode: always }
tags: [experience-platform, privacy, data]
topicTags: [data]
overridable: true
---

Honor consent before collecting or activating data. Check and propagate the consent signal so events from users who have not opted in are not processed, and carry consent through the XDM payload. Do not collect data you do not have a basis to use.

Never place unmanaged personal data into XDM. Map PII to the correct identity namespaces, label sensitive fields with the appropriate data-usage governance, and minimize collection to what each use case actually requires. Treat free-text and custom fields as the easiest place for PII to leak in unmanaged.

Good:

```js
alloy('sendEvent', {
  xdm: {
    consentStrings: [{ standard: 'IAB TCF', version: '2.0', value: '...' }],
    identityMap: { Email: [{ id: 'user@example.com' }] },
  },
});
```

Bad:

```js
// no consent signal; raw PII dumped into an unmanaged free-text field
alloy('sendEvent', { xdm: { notes: 'John Doe, SSN 123-45-6789' } });
```
