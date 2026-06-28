---
kind: rule
id: crypto-hygiene
name: Cryptographic Hygiene
description: Use vetted crypto libraries and strong password hashing; never roll your own; encrypt data in transit.
activation: { mode: always }
tags: [security, cryptography, hashing, tls]
topicTags: [security]
overridable: false
---

Use well-reviewed, current cryptographic libraries and standard algorithms. Do not invent ciphers, construct your own key-derivation scheme, or improvise a token format. Generate keys, nonces, and salts from a cryptographically secure random source, and store key material in a secret manager, never alongside the data it protects.

Hash passwords with a slow, salted, memory-hard algorithm such as argon2, bcrypt, or scrypt; never with a plain fast hash like MD5 or SHA-1, and never with reversible encryption. Encrypt all sensitive data in transit with current TLS and reject downgraded or unauthenticated connections.

Good:

```js
const hash = await argon2.hash(password); // salted, slow, memory-hard
```

Bad:

```js
const hash = md5(password); // fast, unsalted, trivially cracked
```
