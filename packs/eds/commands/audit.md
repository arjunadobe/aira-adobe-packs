---
kind: command
id: eds:audit
name: Performance Audit
description: Run a performance audit and report rule-anchored fixes.
activation: { mode: manual }
tags: [eds, performance, audit]
topicTags: [performance]
overridable: true
---

Run a performance audit of an Edge Delivery Services page and report Core Web Vitals findings with concrete fixes.

For a live page that can be measured, invoke the `eds:lighthouse-audit` skill to run Lighthouse, parse the scores, and map each weakness to the `performance-budget`, `images`, or `lean-deps` rule. For a source-only review without running a page, delegate to the `eds:performance-auditor` subagent to inspect block JavaScript and image markup read-only.

Present findings ordered by impact in the form `metric → cause → rule → fix`, and re-run the audit after changes to confirm the budget is restored.
