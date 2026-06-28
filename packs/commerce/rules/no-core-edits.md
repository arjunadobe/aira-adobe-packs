---
kind: rule
id: no-core-edits
name: No Core Edits
description: Never modify core or vendor code; extend via plugins, preferences, and dependency injection.
activation: { mode: always }
tags: [commerce, architecture]
topicTags: []
overridable: true
---

Never edit core or vendor files in Adobe Commerce. Direct changes are overwritten on upgrade and break maintainability. Customize behavior through the framework's extension points: plugins (interceptors) to wrap public methods, preferences to swap implementations when no other option fits, and dependency injection to configure constructor arguments.

Place customizations in your own module with explicit configuration, so upgrades remain safe and your changes are discoverable.

Good:

```xml
<!-- di.xml: wrap behavior with a plugin, leave core untouched -->
<type name="Magento\Catalog\Model\Product">
  <plugin name="vendor_adjust_price" type="Vendor\Module\Plugin\ProductPlugin"/>
</type>
```

Bad:

```php
// editing vendor/magento/.../Product.php directly — lost on upgrade
public function getPrice() { return $this->customLogic(); }
```
