---
kind: rule
id: auth-checks
name: Enforce Authentication and Authorization
description: Authenticate and authorize every protected path; deny by default and grant least privilege.
activation: { mode: always }
tags: [security, authentication, authorization, access-control]
topicTags: [security]
overridable: false
---

Enforce authentication and authorization on every protected operation, checked server-side on each request. Never rely on a hidden UI control, a client-side flag, or an unguessable identifier as an access control. Confirm both who the caller is and that they are permitted to act on the specific resource.

Deny by default: a path with no explicit grant is forbidden. Grant the least privilege required, and verify resource ownership on every read and write so one user cannot reach another user's data by changing an identifier.

Good:

```js
const order = await orders.find(id);
if (order.ownerId !== session.userId) return forbidden();
```

Bad:

```js
const order = await orders.find(id); // any logged-in user can read any order
return ok(order);
```
