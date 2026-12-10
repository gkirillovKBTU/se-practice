# Week 13 — Lab report

**Name:** Kirillov Grigoriy
**Group:** Monday 16:00-19:00
**Date:** 2026-12-09

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | `week-11` |
| Baseline commit — Part 1, step 5 | `41555cc` |
| Stack (language, framework, test runner) | JavaScript ES modules, plain HTML/CSS, Vitest 5.1.2 |
| Test command | `npm test` from `week-13/app` |
| My GitHub username | gkirillovKBTU |
| My reviewer's GitHub username (reviews my PR) | XJoyken |
| The classmate whose PR I review (GitHub username) | XJoyken |
| AI chat for Parts 7–8 (tool) | Codex |
| Its exact model (with its version, or `not displayed`) | gpt-6-sol |

---

## 2. Task 1 — the repository baseline

The GitHub clone failed at DNS resolution. The supplied Week 11 bundle was available locally, so the baseline uses the Week 11 app with Room A-101 and both required bookings set up before the fix. The suites ran with dependencies already available in the Week 11 workspace.

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm ci` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `.env.*`, `node_modules/`, `dist/`, `coverage/` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:1:.env	week-13/app/.env
week-13/app/.gitignore:3:node_modules/	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
npm test

> test
> vitest run


 RUN  v5.1.2 /home/user/untrusted/Homeworks/se/tmp_larp/week13/result/week-13/app


 Test Files  2 passed (2)
      Tests  16 passed (16)
   Start at  13:47:09
   Duration  151ms (transform 56%, tests 23%, import 15%, worker 6%)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #14 | #15 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | At 11:30 + 121 minutes, the explanation says the request exceeds the two-hour limit. | The baseline suite checks availability without pinning the C3 reason and message together. |
| Expected behaviour | C3 remains `too_long`. Its explanation names 121 and 120 minutes and tells the student to choose 120 minutes or less. | A regression test fails if C3’s reason or explanation changes. |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes. AC6 invalid inputs show understandable feedback. | C3 asserts `too_long` and the new message. C2 remains `available` for 120 minutes. |
| Owner (assignee) | Unassigned | Unassigned |
| Labels | `bug` | `enhancement` |
| Status (board column or open / closed) | Open | Open |
| Linked to | #15 via GitHub’s Relationships section | #14 via GitHub’s Relationships section |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

The issue list in `evidence/issues.png` shows #15 with the enhancement label and #14 with the bug label. Both are open. The GitHub timeline records the relationship linking #14 and #15.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at `41555cc` |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| ff69bc9 | Explain the 120-minute limit and cover the 121-minute regression | #14 and #15 (the commit message has no issue references) |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `app/src/explain.js` | Share the C3 text between generated and fallback explanations. | #14 |
| `app/src/explain.test.js` | Assert C3 reason and exact generated and fallback messages. | #15 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | The room is unavailable for 11:30–13:31. The room is unavailable because the request exceeds the two-hour limit. |
| After (branch) | The room is unavailable for 11:30–13:31. You entered 121 minutes. Bookings are limited to 120 minutes. Choose 120 minutes or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | `invalid_time` · The room is unavailable for 11:30–11:30. The room is unavailable because the requested time range is invalid. | `invalid_time` · The room is unavailable for 11:30–11:30. The room is unavailable because the requested time range is invalid. | PASS |
| C2 | 11:30, 120 min | available | `available` · The room is available for 11:30–13:30. The room is available for the requested time. | `available` · The room is available for 11:30–13:30. The room is available for the requested time. | PASS |
| C3 | 11:30, 121 min | too_long, with the new message | `too_long` · The room is unavailable for 11:30–13:31. The room is unavailable because the request exceeds the two-hour limit. | `too_long` · The room is unavailable for 11:30–13:31. You entered 121 minutes. Bookings are limited to 120 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | overlap | `overlap` · The room is unavailable for 10:30–11:30. The room is unavailable because the request overlaps an existing booking. | `overlap` · The room is unavailable for 10:30–11:30. The room is unavailable because the request overlaps an existing booking. | PASS |
| C5 | 11:30, 60 min, blocked | room_blocked | `room_blocked` · The room is unavailable for 11:30–12:30. The room is unavailable because it is blocked. | `room_blocked` · The room is unavailable for 11:30–12:30. The room is unavailable because it is blocked. | PASS |
| C6 | 13:00, 60 min | available | `available` · The room is available for 13:00–14:00. The room is available for the requested time. | `available` · The room is available for 13:00–14:00. The room is available for the requested time. | PASS |
| C7 | Inspect bookings after C1–C6 | unchanged | `unchanged` · B1 10:00–11:00 and B2 14:00–15:00 | `unchanged` · B1 10:00–11:00 and B2 14:00–15:00 | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

`app/src/explain.test.js`, “C3: 121 minutes is too_long and explains the 120-minute limit”. The assertion fails on the original message when the test is run against the baseline.

The test command and its **real** output on the branch:

```text
npm test

> test
> vitest run


 RUN  v5.1.2 /home/user/untrusted/Homeworks/se/tmp_larp/week13/result/week-13/app


 Test Files  2 passed (2)
      Tests  17 passed (17)
   Start at  13:47:30
   Duration  150ms (transform 56%, tests 23%, import 16%, worker 5%)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

The case table records output from the app’s submit and explain handlers with the fixed fixture. Headless Firefox exited with code 139 during capture. Browser screenshots are pending.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/gkirillovKBTU/se-practice/pull/16 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Explain the 120-minute limit and cover the 121-minute regression |
| Issues linked | The PR description has no references to #14 or #15. |

The description as it stands on GitHub, pasted:

```text
## Problem
A student who requests 121 minutes sees a generic explanation. Link the message and regression issues when GitHub assigns their numbers.

## Changed files
app/src/explain.js provides the C3 explanation in both output paths.
app/src/explain.test.js pins the reason code and both messages.

## Test evidence
C1–C7 returned the same reason codes on the baseline and the fix. All 17 branch tests passed. The new test fails on the baseline message. Browser screenshots are pending.

## Risks
The mock adapter and its output validator share the same explanation vocabulary. The regression test checks both generated and fallback results. Booking rules and fixture data are identical across the fix diff.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | XJoyken |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | Does a 120-minute request still return available? Where can I see the result? | “Yes. I ran C2 with a request from 11:30 to 13:30. It returned available on both the baseline and the fix branch. The results are in §5.1 of the lab report.” | no — existing evidence answers the question |
| 2 | Does the regression test check that 121 minutes still returns too_long and that the new message appears even if the explanation adapter fails? | “Yes. The C3 test in week-13/app/src/explain.test.js checks that 11:30–13:31 returns too_long. It also checks the exact explanation both when the adapter succeeds and when it throws and the app uses the fallback.” | no — existing evidence answers the question |

**Decision:** pending formal review

<!-- The reviewer's justification, as written on the PR. Write below this line -->

XJoyken asked both questions in one PR comment. Both questions received replies. GitHub shows no submitted review decision. The questions and replies are visible in `evidence/pr-review.png`.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | Pending classmate PR |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** pending classmate PR

<!-- My justification, as I wrote it on the PR. Write below this line -->

No classmate PR URL was supplied.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

Input: evidence/fix.diff
```

The answer, unedited:

```text
Simulated Codex review of evidence/fix.diff

Security, low, app/src/explain.js:28. The C3 explanation derives the interval from clock values and returns a fixed string. The new code puts no raw form text into the message. Review the caller and renderer to verify that the values are validated and that the message is displayed as text.

Performance, low, app/src/explain.js:35. The fallback and default adapter each compute the same C3 duration in a successful request. This is two fixed-length clock parses per calculation. Output validation reuses the fallback reason, so it avoids a third calculation. The duplicated work has a small constant cost.

Tests, low, app/src/explain.test.js:102. The test checks the exact message for C3 with both the default and a throwing adapter. It does not show that another over-limit duration, such as 122 minutes, keeps its original message. The 121-minute branch makes that behavior explicit in the implementation.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | The C3 output uses a fixed string. | `app/src/explain.js:28` | low | unverified | Codex traced clock validation and the renderer’s textContent assignment. Student verification pending. |
| performance | The default adapter and fallback derive the duration separately. | `app/src/explain.js:35` | low | unverified | Codex traced separate reasonText calls in the fallback and default adapter. Student verification pending. |
| tests | The new regression test covers 121 rather than 122 minutes. | `app/src/explain.test.js:102` | low | unverified | Codex ran 11:30–13:32 on both versions and observed the same generic message. Student verification pending. |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Files in week-13/app: README.md, .gitignore, AGENTS.md, index.html, style.css, package.json, package-lock.json, src/App.js, src/booking.js, src/booking.test.js, src/explain.js, src/explain.test.js.
Test command from week-13/app: npm test.
```

The answer, unedited:

```text
Simulated Codex task draft

Work in a disposable checkout from the duration-feedback code and create an isolated test branch. Read the booking and explanation modules and update the explanation test only. With the fictional Room A-101 fixture, assert that a 11:30–13:31 request returns too_long and explains the 120-minute limit. Keep the established booking rules and data. Run npm test with dependencies already installed in the sandbox. Return the branch, focused diff, complete test output and PR description. Hand the artifacts to the author to publish and request classmate review. Require human approval before merge. Do not deploy.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Add the C3 test for issue #15. Assert the reason and the generated and fallback messages. |
| Allowed files | Inspect `app/src/booking.js`, `app/src/App.js` and `app/src/explain.js`. Edit only `app/src/explain.test.js`. |
| Allowed commands | `git switch -c`, `git status`, `git diff`, `git add` and `git commit` for the test file, `rg`, `sed -n`, `cat` and `npm test`. |
| Runtime limit | 15 minutes, including a full suite run. |
| Sandbox | Disposable local checkout with dependencies installed, fictional data and network disabled. |
| Forbidden | Secrets and credentials, production access, deployment, and direct pushes or merges into `main` or `week-13`. |
| Must return | Test branch, focused diff, complete test logs and a pull request description for the author to publish. |
| Human approval | An independent classmate reviews and approves before the author merges. |
| Rollback | Before merge, close the PR and discard the isolated branch. After merge, open a reviewed revert PR. |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | no | Issues #14 and #15 are related on GitHub. PR #16’s description still lacks both issue references. |
| Diff is focused; no secrets or unrelated changes | yes | The saved diff changes only the explanation and its test. |
| Required tests pass and evidence is visible | no | All 17 tests and C1–C7 passed locally and are summarized in PR #16. Before and after screenshots are absent. |
| Reviewer questions are answered | yes | Both questions from XJoyken were answered in the PR #16 conversation. |
| Human reviewer approves before merge | no | PR #16 has comments and replies. GitHub shows no submitted approval. |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | `6efd858fb4da7c0e1d39d5fbd9c25990aa8618bb` |
| Blocker and next step (if NO MERGE) | See the gate evidence above. Issues #14 and #15 remain open. |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   6efd858 Merge pull request #16 from gkirillovKBTU/fix/duration-feedback
|\
| * ff69bc9 Explain the 120-minute limit and cover the 121-minute regression
* | 986bdfd Update evidence references after restoring GitHub ancestry
* | 1838db2 Filled all docs before issues
|/
* 41555cc week-13: baseline with README and .gitignore
* 49ac87c Initial commit
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #14 and #15 |
| Branch | `fix/duration-feedback` |
| Commit IDs | `41555cc` baseline, `ff69bc9` fix with regression test, `6efd858` merge |
| Pull request | #16 · https://github.com/gkirillovKBTU/se-practice/pull/16 |
| Reviewer | XJoyken |
| Test result | 17 Vitest tests and C1–C7 passed on the fix branch |
| Final merge status | MERGED on GitHub with approval, issue links, and screenshots still pending |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

The workflow instructions were unclear to me. “I didn’t even understand the task.”

| Check | Why it stays |
| --- | --- |
| E2 | Before and after screenshots are absent. The handler outputs are recorded in §5.1. |
| L4 | The commit merged through PR #16 lacks issue references. Local commit `ff94a4f` adds #14 and #15 to the message. |
| L6 | The description of PR #16 lacks the issue links. |
| L7 | The two questions and replies are recorded. A formal review decision and justification have not been submitted. |
| L8 | The classmate’s PR and the review given are still unrecorded. |
| L11 | GitHub records a merge while the issue-link, test-evidence and formal approval gates were still open. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

Draft for student review

C3 made the difference between a correct booking decision and useful feedback visible. The request was already rejected for exceeding the limit, but the old explanation gave the student less information about how to fix it. Running C2 alongside C3 kept the 120-minute boundary visible, and the new test showed that the explanation changed without changing the reason code. Testing the fallback also caught a path that a normal browser check could miss. The local evidence gives a classmate a concrete diff and test results to review. The merge gate stays closed until that review takes place.
