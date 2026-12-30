# Per-method resource-usage measurement design

- Author: Quantum Network Lab, network testing / lab.
- Status: **design only. No installation, simulation, or server test was executed.** Every scenario remains `not_executed`.
- Builds on the benchmark score explanation proposal: resource use is reported as a fact next to the score, not hidden inside it, until the manager decides to weight it.

## What is measured per ctunnel method

| Resource | Metric | Unit |
|---|---|---|
| CPU | Mean and peak CPU of the core/agent processes during the run, plus idle baseline | Percent of one core, with host core count recorded |
| RAM | Mean and peak resident memory of the core/agent processes | MiB |
| Network overhead | Wire bytes divided by payload bytes in each direction | Ratio and percent overhead |
| Idle cost | CPU and RAM with the tunnel up but no test traffic | Same units as above |

Method list is read from `quantum-cores/ctunnel/MANIFEST.json` at run time; no method is assumed from memory.

## Sampling design

- Same isolated lab, endpoints A and B plus observer, pinned panel/agent/ctunnel versions.
- Baseline first: idle tunnel, no test traffic, at least 60 seconds.
- Load phase: the approved benchmark traffic profile, 15-second settle, at least 60 seconds of sampling, three repetitions.
- Sample CPU and RAM at 1 Hz from the operating system process counters; record mean, peak, and spread across repetitions.
- Count wire bytes at the lab link and payload bytes at the test tool; overhead is computed per direction, never merged into one hidden number.
- Unmeasured values are `null` with a reason, never `0`.

## Acceptance criteria

- Every method in the manifest either has a complete resource record or an explicit `not_executed`/failure reason.
- Idle and load numbers are reported separately; load numbers state the traffic profile and achieved throughput next to them.
- Repetition spread is shown; a method ranking on resources is claimed only when spreads do not overlap or the overlap is reported as uncertainty.
- No resource number is compared across different host sizes without recording host CPU/RAM and normalizing explicitly.

## Result recording

Use the approved result template, extended with host description, method, idle/load CPU and RAM mean and peak, wire/payload bytes per direction, overhead ratio, repetitions and spread, and scrubbed notes. No credential, command line secret, or production route is recorded.

## Dependency

Depends on the benchmark score explanation, automated test specifications, and execution runbook documents. Execution requires separate manager permission and the readiness checklist.
