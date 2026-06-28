---
kind: rule
id: dispatcher-caching
name: Dispatcher Caching
description: Design for dispatcher caching; respect cache rules and invalidation.
activation: { mode: always }
tags: [aem, performance, caching]
topicTags: [performance]
overridable: true
---

Design pages and responses to be cacheable at the dispatcher. The dispatcher is the primary performance and scalability layer in front of the publish tier; uncacheable responses push load onto the application and slow every request. Keep URLs stable and cache-friendly, avoid embedding per-user state in cacheable pages, and use selectors and proper headers so the cache key is correct.

Respect the dispatcher's allow/deny rules and the invalidation contract: rely on activation-driven flushing rather than disabling caching to force freshness.

Good:

```text
/content/site/en/products.html        # cacheable, stable URL
/content/site/en/cart.nocache.html    # per-user, explicitly excluded from cache
```

Bad:

```text
# defeating the cache with query strings and no-store on everything,
# forcing every request through to publish
/content/site/en/products.html?ts=1699999999
```
