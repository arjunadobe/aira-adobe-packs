---
kind: rule
id: spectrum-ui
name: Spectrum UI
description: Build UI with the Spectrum design system components.
activation: { mode: always }
tags: [uxp, plugins, ui]
topicTags: []
overridable: true
---

Build plugin interfaces with the Spectrum design system components rather than ad-hoc HTML controls. Spectrum widgets match the host application's look, adapt to its light and dark themes automatically, and provide accessibility and interaction behavior you would otherwise have to rebuild. A native-feeling panel comes almost for free.

Prefer the provided components for buttons, fields, pickers, and layout, let them inherit theme tokens instead of hardcoding colors, and reserve custom markup for genuinely unique UI.

Good:

```html
<sp-button variant="cta">Apply</sp-button>
<sp-textfield placeholder="Layer name"></sp-textfield>
```

Bad:

```html
<!-- raw controls: no theme adaptation, no host styling, weaker accessibility -->
<button style="background:#1473e6;color:#fff">Apply</button>
```
