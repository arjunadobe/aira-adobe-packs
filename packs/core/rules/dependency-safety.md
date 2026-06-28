---
kind: rule
id: dependency-safety
name: Dependency Safety
description: Avoid dependencies with known critical vulnerabilities; pin versions and prefer maintained packages.
activation: { mode: always }
tags: [security, dependencies, supply-chain]
topicTags: [security]
overridable: true
---

Vet third-party dependencies before adding them and keep them current. Do not ship code that depends on packages with known critical or high-severity vulnerabilities; run an audit as part of the build and address findings promptly. Prefer actively maintained, widely used packages over abandoned ones, and remove dependencies you no longer use.

Pin versions with a committed lockfile so builds are reproducible and an upstream change cannot silently alter your supply chain. Review transitive dependencies, since most risk arrives indirectly.

Good:

```jsonc
// lockfile committed; versions pinned and audited in CI
"dependencies": { "http-client": "4.2.1" }
```

Bad:

```jsonc
// floating range pulls in unaudited new code on every install
"dependencies": { "http-client": "*" }
```
