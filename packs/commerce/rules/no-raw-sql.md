---
kind: rule
id: no-raw-sql
name: No Raw SQL
description: No raw SQL string concatenation; use the framework's data layer.
activation: { mode: always }
tags: [commerce, security, database]
topicTags: [security]
overridable: true
---

Do not build SQL by concatenating strings or interpolating variables into query text. Use the framework's data layer — repositories, collections, and the query builder with bound parameters — so input is escaped and queries stay portable. Raw concatenation invites SQL injection and breaks across database backends.

When you must drop to a lower level, use parameter binding and the connection's quoting helpers; never splice user input directly into a statement.

Good:

```php
$connection->select()
    ->from('vendor_log')
    ->where('entity_id = ?', $id); // bound parameter
```

Bad:

```php
// user input spliced into the query string
$connection->query("SELECT * FROM vendor_log WHERE entity_id = " . $_GET['id']);
```
