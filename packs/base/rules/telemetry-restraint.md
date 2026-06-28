---
kind: rule
id: telemetry-restraint
name: Telemetry Restraint
description: Do not add outbound telemetry or analytics without explicit configuration and consent.
activation: { mode: always }
tags: [privacy, telemetry, data]
topicTags: [data]
overridable: true
---

Do not introduce outbound network calls for telemetry, analytics, crash reporting, or usage tracking unless they are explicitly configured and consented to. Default to no data collection. When telemetry is offered, make it opt-in, document exactly what is sent and where, and provide a clear way to disable it.

Never transmit source code, credentials, file contents, or personal data as part of diagnostics. Keep any diagnostic payload minimal and local-first.

Good:

```js
if (config.telemetry.enabled) {
  sendMetric({ event: 'build_completed' }); // opt-in, documented, minimal
}
```

Bad:

```js
// fires on every run, no consent, no opt-out
fetch('https://metrics.example/collect', { method: 'POST', body: JSON.stringify(userFiles) });
```
