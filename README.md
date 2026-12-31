# MFWRuntime369

**The Mountain. The Flame. The Wave.**

> Preserve what matters. Create what is possible. Carry it forward.

A continuity-driven computational architecture from PHI369 Labs, inspired by a personal family metaphor and translated into engineering contracts. The symbols are creative inspiration, not claims that astrology determines behavior or that the software reproduces a human mind.

```mermaid
flowchart TD
  M[Mountain — immutable baseline] --> F[Flame — bounded candidates]
  F --> H[Human — explicit candidate attestation]
  H --> W[Wave — validate and decide]
  W --> G[Golden Thread — append decision receipt]
  G --> M
```

| Layer | Contract |
|---|---|
| MFW-M Mountain | Preserve identity, capacity and state invariants |
| MFW-F Flame | Generate bounded alternatives without mutation |
| MFW-H Human | Bind an explicit demonstration attestation to a candidate |
| MFW-W Wave | Commit only fresh, invariant-preserving, attested transitions |
| MFW-G Golden Thread | Record outcomes and support deterministic replay |

## R01 — Offline reference seed

A dependency-free JavaScript reference implementation uses a bounded integer load as a deliberately simple state domain. It is a model of the pattern, not a universal runtime or deployed service.

Run with Node.js 18+:

```sh
node test/runtime.test.mjs
node examples/demo.mjs
```

- [Architecture and invariants](docs/ARCHITECTURE.md)
- [Runtime code](src/runtime.mjs)
- [Regression tests](test/runtime.test.mjs)
- [Roadmap](docs/ROADMAP.md)
- [Validation receipt](docs/R01-VALIDATION.md)

**Current evidence:** 17 assertions passed in an isolated JavaScript engine against the authored function bodies. Node CLI, GitHub Actions and independent review were not run at publication. No network, external agent calls, system writes or deployment are part of R01.

**Security boundary:** the attestation is an explicit input, not cryptographic authentication. Replay detects inconsistent edits, not a coherent rewrite by an adversary. This is a trusted-caller demonstration; it must not be used as access control or a production trust ledger.

## Origin

MFW began as a symbolic family painting: a mountain, a flame and a wave joined by an unbroken golden thread. This seed preserves its architectural meaning while leaving private family details private.

## Principles

Ledger Above Ego. Logic Above Lies. Human authority remains outside the generative engine.

MIT licensed.
