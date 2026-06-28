---
kind: rule
id: ims-oauth-conventions
name: IMS OAuth Conventions
description: Use Adobe IMS / OAuth token flows correctly; never embed client secrets in shipped code.
activation: { mode: always }
tags: [security, auth, ims]
topicTags: [security]
overridable: true
---

Authenticate against Adobe IMS using the correct OAuth flow for the context. Use the server-to-server credential flow for backend services and the authorization-code flow for user-facing apps. Never use an implicit or hardcoded-credential shortcut, and never ship a client secret inside distributable code or front-end bundles.

Exchange credentials for short-lived access tokens at runtime, store secrets in environment variables or a secret store, and refresh tokens rather than caching long-lived ones. Request only the scopes the integration needs.

Good:

```js
// secret pulled from the environment, exchanged for a short-lived token
const token = await ims.getAccessToken({
  clientId: process.env.IMS_CLIENT_ID,
  clientSecret: process.env.IMS_CLIENT_SECRET,
  scopes: ['openid', 'AdobeID'],
});
```

Bad:

```js
// secret baked into shipped code
const token = await ims.getAccessToken({ clientSecret: 'p8e-AbC123hardcoded' });
```
