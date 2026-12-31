# MFW architecture — R01

## State machine

Mountain owns a snapshot `{identity, capacity, load, head, revision}`. Genesis requires a short ASCII identifier, integer capacity 1–100, load in [0, capacity], and both counters zero.

Flame accepts a snapshot and emits at most two proposal envelopes `{base, delta}` with delta in {-1,+1}; achievable candidates only. No side effects. A proposal carries the entire baseline, so a later head, a different identity, or changed capacity invalidates it.

Human authority in this reference model is represented by an explicit attestation `{decision:"approve", proposalKey}`. The key is canonical JSON of the normalized proposal, not a cryptographic signature. The caller supplies the decision; the helper merely constructs the object. It must not be mistaken for identity verification, actual owner consent, or authorization infrastructure.

Wave checks candidate freshness, bounds, and exact attestation binding in that order. Receipt outcome is one of COMMITTED, STALE, INVARIANT_REJECTED, NOT_APPROVED. Non-commits preserve application state; all well-formed decisions advance the ledger head. Malformed inputs throw and do not create a receipt. Committed decisions alone increment the revision.

Golden Thread records sequence, normalized candidate, attestation, outcome and before/after snapshots. The returned model is recursively frozen. Replay re-executes the ordered decisions starting with genesis and compares receipts and final state. The session is capped at 256 decisions.

## Invariants

1. Identity and capacity never change across a valid transition chain.
2. Load remains an integer in [0, capacity].
3. Each receipt advances head exactly once; revision increments only on COMMITTED.
4. A successful transition requires exact current baseline and exact candidate attestation.
5. Denial is evidence, not an invisible mutation; old approvals become stale even after denial.
6. Candidate generation does not mutate state.
7. Replaying every valid receipt yields the same state and outcome sequence.

## Scope and threat model

The reference model assumes trusted caller and in-memory objects originating from its functions. A malicious caller can construct an attestation or forge an entire consistent history. The replay checker establishes consistency only; it is not a signature, tamper-proof log, durable storage, distributed consensus, or production permission boundary. No execution of generated code or external actions. No durable crash recovery, concurrency, real identity, secrets, or network I/O.

The host must authenticate humans and bind their consent to a canonical candidate and actual current state before a real-world side effect. Production adapters also need a transaction or compare-and-swap boundary, explicit policy, durable receipts, recovery rules, independent verification, and bounded execution.

## Integration hypotheses (not implemented)

- Mountain could import policy and state contracts from PhiTrust / TMC.
- Flame could accept candidates from Altermath / PhiPrism / PhiConstruct.
- Wave could route authorized state transitions in PhiStream / PhiInfinitum.
- Golden Thread could export evidence to a continuity ledger.
- Infinite Home could adopt per-room invariants and adapter contracts.

None of these are active integrations; the seed has no dependency on those repositories.
