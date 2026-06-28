---
kind: rule
id: service-contracts
name: Service Contracts
description: Depend on service contracts and APIs, not concrete classes.
activation: { mode: always }
tags: [commerce, architecture, api]
topicTags: []
overridable: true
---

Program against service contracts: the published API interfaces (repositories, management, and data interfaces) rather than concrete model or resource-model classes. Service contracts are the stable, versioned boundary; concrete implementations are internal and may change between releases.

Type-hint interfaces in constructors so dependency injection supplies the configured implementation, and use data interfaces for the objects you pass across module boundaries.

Good:

```php
public function __construct(\Magento\Catalog\Api\ProductRepositoryInterface $productRepository)
{
    $this->productRepository = $productRepository;
}
```

Bad:

```php
// reaching into a concrete model — brittle across upgrades
public function __construct(\Magento\Catalog\Model\ResourceModel\Product $resource) {}
```
