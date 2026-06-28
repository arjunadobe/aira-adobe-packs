---
kind: rule
id: web-sdk-usage
name: Web SDK Usage
description: Use the Web SDK correctly for data collection and personalization.
activation: { mode: always }
tags: [experience-platform, web-sdk]
topicTags: []
overridable: true
---

Use the Web SDK as the single, unified interface for data collection and personalization on the web. Configure one instance, send events with `sendEvent`, and structure payloads against your XDM schema so collected data lands in the right fields. Do not bolt on separate legacy libraries for analytics, personalization, and identity when the Web SDK covers them through one request.

Request personalization decisions and render them through the SDK's rendering flow, and manage configuration server-side via the datastream rather than scattering it across the page.

Good:

```js
alloy('sendEvent', {
  xdm: { eventType: 'commerce.productViews', productListItems: [{ SKU: 'A-100' }] },
});
```

Bad:

```js
// raw, unstructured payload to a hand-built endpoint, bypassing XDM and the SDK
fetch('/collect', { method: 'POST', body: 'view=A-100' });
```
