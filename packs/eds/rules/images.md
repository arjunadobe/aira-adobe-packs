---
kind: rule
id: images
name: Optimized Responsive Images
description: Serve responsive picture markup with explicit dimensions to avoid layout shift.
activation: { mode: always }
tags: [eds, performance, images]
topicTags: [performance]
overridable: true
---

Images are usually the heaviest part of a page, so serve them responsively. Use a `<picture>` element with multiple `<source>` entries so the browser can pick an optimized format and size for the viewport. Always set explicit `width` and `height` (or an equivalent aspect ratio) on the `<img>` so the browser reserves space and the layout does not shift as the image loads — that protects Cumulative Layout Shift.

Lazy-load images below the fold and let the primary above-the-fold image load eagerly so it does not delay the largest contentful paint. Give every image meaningful `alt` text.

Good:

```html
<picture>
  <source type="image/webp" srcset="/media/hero.webp 1200w" />
  <img src="/media/hero.jpg" width="1200" height="600" alt="Team at work" loading="eager" />
</picture>
```

Bad:

```html
<!-- no dimensions: causes layout shift; single large format; missing alt -->
<img src="/media/hero.jpg" />
```
