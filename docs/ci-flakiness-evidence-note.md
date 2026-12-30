# CI flakiness evidence note

- Author: Quantum Network Lab, network testing / lab.
- Status: **documentation only. No code change, server request, installation, or execution was performed.** Every scenario remains `not_executed`.
- Purpose: record one observed CI inconsistency with exact evidence, so a future flaky-test investigation starts from facts, not memory.

## Observed evidence

- Pull request #282 changed only two documentation link references in `docs/local-simulation-scripts-and-templates.md`; no code file was touched.
- Head: `61eee4781e1a13413aaa6b48d99a43263fbdca50`.
- CI run `52320695649` on that head failed in job `build-vet-test`, step `Test (default)`.
- CI run `52320684161` on the same head completed with success.
- Same head, same code, different test outcome: the failure is not explained by the documentation change. Test flakiness is the likely explanation, but the exact failing test and root cause were not proven from the available evidence.

## Handling rule proposed

- A documentation-only pull request with one failed and one successful CI run on the same head is not declared merge-ready until a fresh green run and QA ruling, matching the manager's decision for #282.
- The failing run ID, job, and step are recorded in the pull-request report immediately, with the successful same-head run as counter-evidence.
- Repeated flakiness in the same job is reported to the manager with run IDs so the test owner can investigate; the lab does not change code outside its ownership.

## Dependency

Depends on the automated test specifications and post-window decision matrix documents. No code change is part of this note.
