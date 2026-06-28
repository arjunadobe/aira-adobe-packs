# AIRA Adobe Packs

A vendor-neutral catalog of **rules**, **skills**, **subagents**, **commands**, and **hooks**
for Adobe development. The catalog is plain Markdown with YAML front-matter plus a small set
of neutral JSON manifests, so it can be consumed by the AIRA IDE or by any other model or host.

## What is in here

Each *pack* groups guidance for one Adobe surface (or for cross-cutting engineering concerns):

| Pack | Scope | Always on |
|---|---|---|
| `core` | Security baseline and general engineering practice | yes |
| `base` | Adobe-wide conventions (IMS/OAuth, secrets, telemetry) | yes |
| `commerce` | Adobe Commerce extension and data practices | on trigger |
| `aem` | Adobe Experience Manager component and caching practice | on trigger |
| `app-builder` | Adobe App Builder runtime actions and mesh | on trigger |
| `eds` | Adobe Edge Delivery Services blocks and performance | on trigger |
| `experience-cloud` | Experience Platform data, identity, and consent | on trigger |
| `adjacent-uxp` | UXP plugin sandbox, manifest, and UI | on trigger |

## Authorable content

Every authorable file is Markdown with a YAML front-matter header:

```yaml
---
id: <slug>
name: <human name>
description: <one line>
kind: rule | skill | subagent | command | hook
activation: { mode: always | manual | intelligent | pathGlob, pathPattern?: <glob> }
tags: [<short tags>]
topicTags: [security, performance, ...]
overridable: true | false
---
```

Identifiers are namespaced as `pack:slug` (for example `eds:create-block`, `core:security-review`).
Core security rules are non-overridable; other guidance may be overridden by a host or project.

## Neutral manifests

- `packs/<id>/pack.json` — pack metadata (id, name, version, trigger, alwaysOn, compat).
- `packs/<id>/hooks/hooks.json` — automation hooks keyed on the neutral events
  `on-file-save`, `on-pre-edit`, and `pre-commit`. Hooks that mutate files or run heavy or
  network operations ship disabled by default.
- `catalog/index.json` — the generated catalog of every pack and item (do not edit by hand).
- `triggers.json` — the generated detector-to-pack map.

## Build and test

```bash
node scripts/build-catalog.mjs   # regenerate catalog/index.json and triggers.json
npm test                         # validate every authorable file and manifest
```

The build uses only Node 20 built-ins; the project declares no runtime dependencies.

## Disclaimer

This project is independent and is **not affiliated with, sponsored by, or endorsed by Adobe**.
Adobe and Adobe product names are trademarks of their respective owners and are used here
nominatively, only to describe the Adobe technologies this guidance applies to.

## License

MIT. See [LICENSE](./LICENSE).
