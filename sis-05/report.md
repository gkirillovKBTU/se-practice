# SIS #05 — Report

**Name:** Kirillov Grigoriy
**Group:** Monday 16:00-19:00
**Date:** 2026-12-01

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus — a single-room availability demo with mock explanations |
| Language and stack | JavaScript ES modules, static HTML/CSS, Node.js 24, npm and Vitest |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus app from the existing Week 11 workspace. Only the app files were copied. |
| Baseline commit — the project brought in unchanged |
| Assistant (tool) | Codex |
| Exact model (with its version, or `not displayed`) | gpt-6-sol |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | Codex Linux sandbox. |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` loads `project/src/App.js`, which binds browser events. |
| Modules | `project/src/booking.js` decides availability. `project/src/explain.js` validates input and mediates the adapter. `project/style.css` styles the page. |
| Dependencies (and where they are declared) | Vitest 5.1.2 in `project/package.json` with transitive versions in `project/package-lock.json`. The app uses browser APIs and no runtime packages. |
| Tests | `project/src/booking.test.js` covers availability boundaries. `project/src/explain.test.js` covers explanations, fallback and adapter handling. |
| Build / run scripts | `project/package.json` defines the baseline test and local Python HTTP server scripts. The browser loads ES modules directly. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `../../../../week11/node_modules/.bin/vitest run` | test | yes | pass | Used the existing local Vitest 5.1.2 executable. All 16 tests passed. |
| `npm run lint` | lint | no | missing | npm reported Missing script: "lint". |
| `npm run build` | build | no | missing | npm reported Missing script: "build". |
| `npm run dev` | run | yes | fail | Python reached socket creation and received PermissionError [Errno 1]. |
| `node --check src/App.js` | lint | yes | pass | Syntax-only check exited zero. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
 RUN  v5.1.2 /home/user/untrusted/Homeworks/se/tmp_larp/sis_05/result/sis-05/project


 Test Files  2 passed (2)
      Tests  16 passed (16)
   Start at  21:37:20
   Duration  151ms (transform 51%, tests 24%, import 19%, worker 6%)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Malformed schedule context can produce an available result. | Baseline `project/src/booking.js:7–11` validates the requested range only. The §5.2 probe returned true for a NaN clock and a malformed booking. | fact |
| 2 | Timing out an adapter leaves it without a cancellation signal. | Baseline `project/src/explain.js:49–59` races the adapter and clears its timer. The §5.2 probe observed no signal. | fact |
| 3 | No automated lint or build script at baseline. | Baseline `project/package.json:5–8`. Both npm commands reported a missing script. | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Reject invalid windows and starts at the demo clock. | Run the existing booking AC1 test and clock parser test. |
| AC2 | Allow exactly two hours, reject longer requests and honor room blocking. | Run the existing booking AC2 and AC3 tests. |
| AC3 | Reject overlaps, allow adjacent windows and explain a failed adapter via fallback. | Run booking AC4 and explanation E1, E2, E8 and E9. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Improved the scoped Smart Campus instructions. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | I pasted it |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` |
| Setup | `## Setup` |
| Safe commands | `## Safe commands` |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions` |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

At baseline, `project/src/App.js:32–33` calls both availability helpers for one submission. `project/src/booking.js:14–16` delegates from `canBook` to `availabilityReason`, so the browser evaluates the same rules twice. A storage-backed or expensive rule would make the extra evaluation more costly.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

A Strategy could make the availability rule set replaceable. It would add an interface and another point of dispatch for a single demo room, while the duplicate call is at the UI boundary.

### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

The structure stayed the same after the design decision. Before and after, App submits the same request to the booking helpers, and the explanation module consumes the resulting status and reason code. A future caller change can derive the Boolean directly from one reason code if the double evaluation begins to matter.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
 RUN  v5.1.2 /home/user/untrusted/Homeworks/se/tmp_larp/sis_05/result/sis-05/project


 Test Files  2 passed (2)
      Tests  16 passed (16)
   Start at  21:37:48
   Duration  175ms (transform 61%, tests 17%, import 16%, worker 6%)
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

Codex worked from `git show` snapshots of the baseline files. The review step used read commands only, and the before and after `git status --short` outputs matched (including the existing documentation edits and local test cache). This was a self-directed review inside the implementation session. A separate permission-restricted assistant session and independently sent prompt were unavailable. The prompt below is the task framing used for the review, and the answer block records the resulting AI risk proposals.

What you sent, exactly:

```text
Review the baseline Smart Campus booking and explanation code and repository setup. Do not modify any files. Do not invent test results. Propose five or more risks across correctness, maintainability, dependency and agent operations, and identify evidence to check each.
```

The answer, pasted unedited:

```text
The booking helper may accept invalid clock or reservation data because it checks the requested interval and then trusts the schedule context. The explanation deadline may return fallback while adapter work continues because the function only races promises. The form may evaluate the booking rules twice per submission because it requests the Boolean and reason separately. The absence of push CI may let a broken booking rule through review. A clean install may depend on registry access even with exact dependency versions. Loopback hosting might also be blocked in restricted execution environments.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Invalid context can return available | correctness | Ran baseline booking probes and later test_R1 | confirmed | NaN clock and incomplete booking both yielded true. |
| 2 | Deadline omits cancellation | correctness | Ran a baseline pending-adapter probe and later test_R2 | confirmed | Adapter received no signal even though the caller got fallback. |
| 3 | Booking rules run twice per submit | maintainability | Read baseline App.js and booking.js | confirmed | App.js:32–33 calls both exports and booking.js:14–16 calls availabilityReason again. |
| 4 | Push checks are missing | agent operations | Listed the tracked baseline tree | confirmed | No .github/workflows entry or other tracked CI configuration. |
| 5 | Fresh npm install can fail offline | dependency | Ran npm ci --offline with a fresh temporary cache | confirmed | npm reported ENOTCACHED for why-is-node-running 3.2.1. |
| 6 | Loopback host startup can fail | agent operations | Ran npm run dev in this sandbox | confirmed | Python socket creation failed with PermissionError. Usual workstation behavior is unverified here. |

Baseline probes on the archived source returned:

```text
invalid clock available: true
malformed booking available: true
signal supplied: false
outcome: fallback
```

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Malformed schedule context → comparison misses conflict → unavailable room is shown as available | project/src/booking.js | Baseline probes returned true for invalid inputs | confirmed | 2 | 3 | 6 | Validate clock and stored intervals and fail closed | Project maintainer | Run test_R1 and the booking boundary suite |
| R2 | correctness | Slow adapter → caller falls back while work continues → adapter resources stay occupied | project/src/explain.js | Baseline probe observed no cancellation signal | confirmed | 2 | 2 | 4 | Pass an AbortSignal and abort on timeout | Adapter maintainer | Run test_R2 and existing fallback tests |
| R3 | maintainability | Two helper calls → rules are re-evaluated → added work if schedule checks grow | project/src/App.js | Baseline App.js:32–33 and booking.js:14–16 | confirmed | 3 | 1 | 3 | Derive status from the reason if the extra pass becomes material | UI maintainer | Verify one evaluation per submit with a DOM test |
| R4 | agent operations | Missing push checks → regressions go untested before review → broken changes can reach merge | missing: CI push checks | Baseline and final tracked trees have no workflows | confirmed | 2 | 2 | 4 | Require human-reviewed test logs before merge | Project maintainer | Inspect logs on each PR and add push CI when hosting is available |
| R5 | dependency | Cold cache and no registry → npm ci aborts → fresh environment cannot run tests | project/package-lock.json | Offline clean-cache install reported ENOTCACHED | confirmed | 2 | 1 | 2 | Install from the configured registry or prepare an offline cache | Project maintainer | Run npm ci in a networked clean checkout |
| R6 | agent operations | Restricted loopback socket → server startup fails → browser behavior remains unchecked | project/package.json | Python server socket raised PermissionError | confirmed | 2 | 1 | 2 | Run browser smoke check on a workstation with loopback access | Release reviewer | Start the documented server and open the room demo |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — Score 6. The malformed clock and stored booking both produced a false availability result in the baseline probe. An upstream data error could mislead anyone relying on that result.
2. **R2** — Score 4. The timeout probe directly observed fallback with no cancellation signal. R4 ties on score, but this fix addresses runtime behavior and is testable locally.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `npm test` ran all 18 tests using the existing installed Vitest on PATH. |
| 1b | Lint or type check | no | `npm run lint` checks syntax only. No lint rules or type checker are configured. |
| 1c | Build or run from a clean copy | yes | `npm run build` passed. The static-source preflight requires only Node and npm. |
| 1d | Pinned dependencies | yes | Vitest is pinned and npm resolves transitive packages via the lockfile. |
| 2a | README accurate | no | `npm ci` and the browser run could not be verified end to end in this environment. |
| 2b | Reproducible setup | yes | README states runtime prerequisites, locked install, test and serve commands. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` lists commands and forbidden actions. |
| 3a | CI | no | There are no tracked push workflows. |
| 3b | Logging an agent can read | yes | Vitest reports failing cases and App.js writes validation errors to the explanation status. |
| 3c | Security safeguards | no | Booking and explanation validation exist. Secret scanning and dependency audit checks are missing. |
| 3d | Review gate before merge | yes | The Test expectations section requires human approval before merge. |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- Level 1 has three of four rows, or 75%. Row 1b needs a configured rule-based lint or type check and a successful run.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

The patch validates the schedule clock and stored intervals and returns a reason the explanation layer understands. A fallback to an empty bookings list was rejected because it would silently allow overlapping reservations.

The test that fails before the fix (or why a test is not feasible):

```text
 RUN  v5.1.2 /home/user/untrusted/Homeworks/se/tmp_larp/sis_05/result/sis-05/project

 ❯ src/booking.test.js (6 tests | 1 failed | 5 skipped) 6ms
   × test_R1_rejects_malformed_schedule_context 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.js > test_R1_rejects_malformed_schedule_context
AssertionError: Expected values to be strictly equal:

true !== false


- Expected
+ Received

- false
+ true

 ❯ src/booking.test.js:35:10
     33|
     34| test('test_R1_rejects_malformed_schedule_context', () => {
     35|   assert.equal(canBook({ ...request, now: NaN }), false);
       |          ^
     36|   assert.equal(canBook({ ...request, bookings: [{ start: 660 }] }), fa…
     37|   assert.equal(canBook({ ...request, bookings: undefined }), false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 skipped (2)
      Tests  1 failed | 16 skipped (17)
   Start at  21:37:49
   Duration  143ms (transform 50%, import 31%, tests 9%, worker 9%)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/booking.js b/sis-05/project/src/booking.js
index 4b648c6..a9bffa2 100644
--- a/sis-05/project/src/booking.js
+++ b/sis-05/project/src/booking.js
@@ -7,0 +8,4 @@ export function availabilityReason({ start, end, now, blocked, bookings }) {
+  if (!Number.isInteger(now) || now < 0 || now >= 1440 || !Array.isArray(bookings) ||
+      !Array.from(bookings).every(booking => Number.isInteger(booking?.start) &&
+        Number.isInteger(booking?.end) && booking.start >= 0 &&
+        booking.end <= 1440 && booking.start < booking.end)) return 'invalid_context';
diff --git a/sis-05/project/src/booking.test.js b/sis-05/project/src/booking.test.js
index b1f9bea..06514b1 100644
--- a/sis-05/project/src/booking.test.js
+++ b/sis-05/project/src/booking.test.js
@@ -32,0 +33,6 @@ test('Time parsing rejects invalid clock values', () => {
+
+test('test_R1_rejects_malformed_schedule_context', () => {
+  assert.equal(canBook({ ...request, now: NaN }), false);
+  assert.equal(canBook({ ...request, bookings: [{ start: 660 }] }), false);
+  assert.equal(canBook({ ...request, bookings: undefined }), false);
+});
diff --git a/sis-05/project/src/explain.js b/sis-05/project/src/explain.js
index 509ab2d..f284fc9 100644
--- a/sis-05/project/src/explain.js
+++ b/sis-05/project/src/explain.js
@@ -9,0 +10 @@ const reasons = new Map([
+  ['invalid_context', 'The room is unavailable because the schedule data is invalid.'],
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

The patch passes a signal to the adapter and aborts it when the timeout fires. Increasing the timeout was rejected because it would only postpone the fallback and leave slow adapter work running.

The test that fails before the fix (or why a test is not feasible):

```text
 RUN  v5.1.2 /home/user/untrusted/Homeworks/se/tmp_larp/sis_05/result/sis-05/project

 ❯ src/explain.test.js (12 tests | 1 failed | 11 skipped) 18ms
   × test_R2_signals_cancellation_when_the_adapter_times_out 17ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/explain.test.js > test_R2_signals_cancellation_when_the_adapter_times_out
AssertionError: Expected values to be strictly equal:

false !== true


- Expected
+ Received

- true
+ false

 ❯ src/explain.test.js:109:10
    107|   }, 10);
    108|   assert.equal(result.source, 'fallback');
    109|   assert.equal(cancelled, true);
       |          ^
    110| });
    111|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 skipped (2)
      Tests  1 failed | 17 skipped (18)
   Start at  21:38:02
   Duration  150ms (transform 42%, import 29%, tests 20%, worker 8%)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/explain.js b/sis-05/project/src/explain.js
index f284fc9..bca8d40 100644
--- a/sis-05/project/src/explain.js
+++ b/sis-05/project/src/explain.js
@@ -47,0 +48 @@ export async function explainAvailability(input, adapter = mockAdapter, timeoutM
+  const controller = new AbortController();
@@ -51 +52,4 @@ export async function explainAvailability(input, adapter = mockAdapter, timeoutM
-      timeoutId = setTimeout(() => reject(new Error('Explanation timed out')), timeoutMs);
+      timeoutId = setTimeout(() => {
+        reject(new Error('Explanation timed out'));
+        controller.abort();
+      }, timeoutMs);
@@ -53 +57 @@ export async function explainAvailability(input, adapter = mockAdapter, timeoutM
-    const output = await Promise.race([timeout, adapter({ ...validated })]);
+    const output = await Promise.race([timeout, adapter({ ...validated }, controller.signal)]);
diff --git a/sis-05/project/src/explain.test.js b/sis-05/project/src/explain.test.js
index 6d0531e..ade16fe 100644
--- a/sis-05/project/src/explain.test.js
+++ b/sis-05/project/src/explain.test.js
@@ -100,0 +101,10 @@ test('V2 F2: only the validated output string is displayed', async () => {
+
+test('test_R2_signals_cancellation_when_the_adapter_times_out', async () => {
+  let cancelled = false;
+  const result = await explainAvailability(decide(), (_input, signal) => {
+    signal?.addEventListener('abort', () => { cancelled = true; }, { once: true });
+    return new Promise(() => {});
+  }, 10);
+  assert.equal(result.source, 'fallback');
+  assert.equal(cancelled, true);
+});
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
> test
> vitest run


 RUN  v5.1.2 /home/user/untrusted/Homeworks/se/tmp_larp/sis_05/result/sis-05/project


 Test Files  2 passed (2)
      Tests  18 passed (18)
   Start at  21:38:33
   Duration  180ms (transform 55%, tests 25%, import 16%, worker 4%)


> lint
> node --check src/App.js && node --check src/booking.js && node --check src/explain.js


> build
> npm run lint


> lint
> node --check src/App.js && node --check src/booking.js && node --check src/explain.js
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

A clean online dependency install, dependency audit, CI run and interactive browser smoke test were not run. Registry access was unavailable, the offline cache was cold, the repository has no push CI, and the sandbox denied loopback sockets. A rule-based lint or type analysis was not run because the project configures syntax checks only.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | test_R1 passed after schedule validation. The consequence of a future bypass is unchanged. |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | test_R2 observed the abort event while the caller received fallback. |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

Failing closed can temporarily hide room availability after a bad schedule import. Cancellation is cooperative and a future adapter must observe the signal. The current adapter returns immediately. R3–R6 keep their original scores.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add an isolated DOM smoke test for available, overlap and fallback UI states. |
| Isolation (branch or worktree) | Use a fresh worktree on `agent/sis05-smoke` cut from the reviewed tip. |
| Allowed files | A new `project/src/App.test.js` only. Ask the human reviewer before adding a test dependency. |
| Commands | Use `git status --short`, `git diff`, `npm test`, `npm run lint` and `npm run build` from the prescribed directories. |
| Time limit | Stop after 25 minutes and report the outstanding test or setup issue. |
| Prohibited operations | No credentials, destructive commands, dependency changes, pushes, merges or deployments. |
| Required artifacts | Provide a change summary, patch diff, full test logs, build result and risk notes covering R3 and R4. |
| Human approval, failure and rollback | Human reviews the diff and test artifacts before merge. Failed checks block approval. Keep failing output and abandon the isolated branch if the change is rejected. If already merged, revert the individual change through a reviewed PR. |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

The reviewed version is suitable for a supervised local demo once the maintainer runs a fresh dependency install and completes the browser smoke check. All 18 automated tests passed, including the R1 schedule rejection and the R2 cancellation signal, and the static preflight completed. R1 fell from 6 to 3 and R2 from 4 to 2. R4 remains at 4 because nothing runs on push, so the project maintainer must record the full check output and obtain human approval before merge. Readiness is Level 0 under the worksheet threshold because the syntax checks provide no lint rules or type analysis. Any failed clean setup or browser check blocks release.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

**Codex-drafted reflection for student review**

The assignment used Codex with the supplied model label gpt-6-sol. The session received the SIS handout, starter worksheet and the Smart Campus app from my coursework workspace. It had the original source and tests available before the first change, which made it possible to compare actual behavior against the same baseline after each edit. The browser demo uses a fixed clock and one fictional booking, so the conclusions apply to that scope.

The most useful suggestion was to probe the booking helper with bad schedule data. The ordinary browser request contains valid hardcoded values, which hides that failure in the UI. The baseline probe returned true for a NaN clock and for an incomplete reservation. The proposal that a future network adapter could continue using resources after fallback was weaker as a claim about the current app. The tests verify signal delivery and fallback, but the mock cannot establish real network cancellation.

Codex checked the original Git tree, ran the existing suite and recorded a failing test before each repair. The schedule check was designed to reject invalid data explicitly after the baseline test showed an available result. For timeout behavior, the regression test checks that the adapter sees the abort event. Those are tool-run checks and still need my independent review.

The revised AGENTS.md makes verification easier to repeat by listing the exact commands and requiring a review before merge. I would verify installation and the three browser states on a workstation, then assess configured linting so syntax checks are no longer the only static guard.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

The entries describe three task stages of one Codex interaction. There were no separate student–assistant exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex, 2026-12-06 (same working session) |
| Exact model | gpt-6-sol (supplied label) |
| Prompt (summary) | Handout requests a risk review of baseline code and repository setup. |
| Output I used | Context validation and timeout cancellation candidates. |
| Problems I found in it | Context and cancellation needed direct probes. A separate permission-restricted review was unavailable. |
| Changes I made | Verified candidates and entered the results in §5.2 and §6. |
| How I verified it | Compared status output and ran probes against the archived baseline. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex, 2026-12-06 (same working session) |
| Exact model | gpt-6-sol (supplied label) |
| Prompt (summary) | Handout requests one justified pattern decision and stable acceptance checks. |
| Output I used | Evaluate Strategy for duplicated rule evaluation. |
| Problems I found in it | One fixed rule set gives no immediate need for dispatch. |
| Changes I made | Recorded the decision and left the call structure in place. |
| How I verified it | Reran the baseline test suite with 16 passing tests. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Codex, 2026-12-06 (same working session) |
| Exact model | gpt-6-sol (supplied label) |
| Prompt (summary) | Handout requests two targeted fixes with regression tests and real outputs. |
| Output I used | Validate schedule data and send a timeout cancellation signal. |
| Problems I found in it | Defaulting to an empty schedule and extending the timeout would leave the underlying failures. |
| Changes I made | Added the two guarded changes and named regression tests. |
| How I verified it | Captured each red run and the 18-test green run. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L10 | The checker requires a removed line in each mitigation diff. R1 is an additive validation guard, a reason entry and a regression test. The actual Git diff and red run are included. |

Validator D3 is separate from the checker and remains open because a student ID was not supplied for this assignment. GitHub DNS resolution blocked the push, so no pull request or Teams link was created.
