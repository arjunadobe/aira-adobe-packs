---
kind: skill
id: core:generate-tests
name: Generate Tests
description: Detect the test framework from the ecosystem and scaffold happy-path plus edge and error tests for selected code.
activation: { mode: manual }
tags: [testing, scaffolding, quality]
topicTags: [testing]
---

Generate tests for the selected code by detecting the project's test framework at runtime and producing a happy-path case plus at least one edge or error case.

## Step 1 — Detect the ecosystem and framework

Identify the framework from the present manifest and its declared dependencies; do not assume one language:

- `package.json`: read its dev dependencies and scripts to find the configured runner (for example a `test` script) and match its assertion style.
- `requirements.txt` or `pyproject.toml`: detect the Python framework in use (such as the one referenced by config or dev dependencies) and follow its conventions.
- `composer.json`: detect the PHP test framework from `require-dev`.
- `pom.xml` or `build.gradle`: detect the JVM test framework on the test classpath.
- `go.mod`: use the standard Go testing package.

Mirror the existing tests' directory layout, naming, and import conventions so new files fit the project.

## Step 2 — Analyze the target

Read the selected functions or classes. Identify inputs, outputs, side effects, dependencies to stub, and the boundaries and failure modes worth covering.

## Step 3 — Scaffold

Write tests in the detected framework's idiom: at least one happy-path assertion and one edge or error case (empty input, boundary value, invalid argument, or dependency failure). Keep tests deterministic and independent. Output the new test file at the conventional path and note any stubs the developer must fill in.
