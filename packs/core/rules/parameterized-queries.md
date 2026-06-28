---
kind: rule
id: parameterized-queries
name: Parameterized Queries Only
description: Use parameterized queries or prepared statements for all data access; never concatenate untrusted data into a query string.
activation: { mode: always }
tags: [security, sql, injection, database]
topicTags: [security]
overridable: false
---

Build every database query with bound parameters or prepared statements so the engine treats user data strictly as values, never as executable query structure. This holds for SQL and for query languages in document, graph, and search stores. Never assemble a query by string concatenation or interpolation with untrusted data.

When a dynamic identifier such as a table or column name is unavoidable, validate it against a fixed allow-list of known names rather than passing it through, since identifiers cannot be parameterized.

Good:

```js
db.query('SELECT * FROM users WHERE email = $1', [email]);
```

Bad:

```js
db.query("SELECT * FROM users WHERE email = '" + email + "'");
```
