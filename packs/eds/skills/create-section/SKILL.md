---
kind: skill
id: eds:create-section
name: Create Section
description: Create section metadata and section styling to group and style blocks.
activation: { mode: manual }
tags: [eds, sections, authoring]
topicTags: []
overridable: true
---

Sections group the blocks on a page and carry section metadata that controls styling and behavior. Use this skill to add a styled section.

Steps:

1. Decide the section's purpose and a style name (lowercase, hyphenated, e.g. `highlight`).
2. In the document, separate the section from its neighbors and add a Section Metadata block — a two-column table whose rows are key/value pairs. Set a `Style` key to the style name so the rendered section gains a matching class.
3. Add styling for that class in the project stylesheet, scoping rules under the section class so they do not leak to other sections.
4. Keep styling lightweight and respect the performance budget; avoid large background images without dimensions and avoid layout shifts.

Section Metadata the author writes:

| Section Metadata |           |
| ---------------- | --------- |
| Style            | highlight |

Corresponding styling:

```css
/* styles for a section with Style: highlight */
.section.highlight {
  background: var(--highlight-bg, #f5f7ff);
  padding: 2rem 1rem;
}
.section.highlight > .default-content-wrapper { max-width: 60ch; margin-inline: auto; }
```

Verify the section reads correctly and that its styling does not regress Cumulative Layout Shift.
