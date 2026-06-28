---
kind: skill
id: eds:lighthouse-audit
name: Lighthouse Audit
description: Run a performance audit, parse the results, and propose fixes mapped to the performance budget.
activation: { mode: manual }
tags: [eds, performance, audit]
topicTags: [performance]
overridable: true
---

Run a performance audit of a page, read the results, and turn each weakness into a concrete fix tied to a rule.

Steps:

1. Run a Lighthouse audit against the target page (mobile profile first, since it is the stricter budget).
2. Read the category scores and the Core Web Vitals: Largest Contentful Paint, Cumulative Layout Shift, and Interaction to Next Paint.
3. For each failing or near-failing metric, identify the responsible block or asset from the diagnostics and the network waterfall.
4. Map each finding to a fix:
   - LCP regressions from heavy or eager media → the images rule (responsive `<picture>`, explicit dimensions, eager hero / lazy rest).
   - CLS from missing dimensions or late-inserted content → the images and block-structure rules.
   - INP or total-blocking-time from large scripts → the lean-deps and performance-budget rules (defer offscreen work, drop heavy libraries).
   - Render-blocking third-party scripts → the performance-budget rule.
5. Present a short ordered list: metric, score, cause, the rule it maps to, and the specific change.
6. Re-run the audit after fixes and confirm the budget is restored.

Report each finding in the form: `metric → cause → rule → fix`, so the path from symptom to remedy is explicit.
