# R01 validation receipt

- Scope: authored JavaScript runtime function bodies and the 17 checks in test/runtime.test.mjs.
- Execution: isolated JavaScript engine; testSuite invoked directly before the publish operation.
- Result: 17 passed, 0 failed.

- PASS — genesis
- PASS — bounded candidates
- PASS — immutable state
- PASS — approved transition
- PASS — identity and capacity preserved
- PASS — missing approval denies
- PASS — denial advances head and prevents stale approval
- PASS — bounds reject even approved candidate
- PASS — approval bound to exact candidate
- PASS — foreign state rejected
- PASS — replay mixed outcomes
- PASS — replay detects inconsistent receipt
- PASS — replay detects inconsistent final state
- PASS — bounded session
- PASS — budget rejects continuation
- PASS — invalid genesis rejected
- PASS — malformed approval rejected

## Not performed
- Node module loader / CLI execution (local executor unavailable).
- GitHub Actions or independent reviewer.
- External integration, security audit or production benchmark.

Self-authored tests are not independent review. Do not claim production readiness. Re-run the published suite with Node before further integration.
