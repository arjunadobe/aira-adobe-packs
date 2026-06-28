---
id: sample-rule
name: Sample Rule
description: A well-formed authorable file used to self-test the front-matter parser.
kind: rule
activation: { mode: pathGlob, pathPattern: src/** }
tags: [sample, fixture]
topicTags: [security]
overridable: false
---

This body is intentionally short. The harness asserts the parser reads the
front-matter above into the expected shape, including the inline activation
object and the inline arrays.
