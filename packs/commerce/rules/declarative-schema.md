---
kind: rule
id: declarative-schema
name: Declarative Schema
description: Define database structure via declarative schema and data patches, not ad-hoc SQL.
activation: { mode: always }
tags: [commerce, database, schema]
topicTags: []
overridable: true
---

Declare database structure in declarative schema (`db_schema.xml`) so the framework can compute and apply the difference between current and desired state, including clean rollback. Do not create or alter tables with imperative install/upgrade SQL scripts.

For data changes, use idempotent data patches rather than raw SQL run during setup. Keep schema and data concerns separate, and let the schema whitelist track structural history.

Good:

```xml
<!-- db_schema.xml: declarative, diffable, reversible -->
<table name="vendor_log" resource="default" engine="innodb">
  <column xsi:type="int" name="entity_id" padding="10" unsigned="true" nullable="false"/>
</table>
```

Bad:

```php
// imperative DDL in a setup script — no diff, no clean rollback
$installer->run("CREATE TABLE vendor_log (entity_id INT)");
```
