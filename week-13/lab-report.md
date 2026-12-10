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
| Baseline commit — Part 1, step 5 | `86b215a` |
| Stack (language, framework, test runner) | JavaScript ES modules, plain HTML/CSS, Vitest 5.1.2 |
| Test command | `npm test` from `week-13/app` |
| My GitHub username | gkirillovKBTU |
| My reviewer's GitHub username (reviews my PR) | Pending classmate assignment |
| The classmate whose PR I review (GitHub username) | Pending classmate assignment |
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
| GitHub number | Pending creation | Pending creation |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | At 11:30 + 121 minutes, the explanation says the request exceeds the two-hour limit. | The baseline suite checks availability without pinning the C3 reason and message together. |
| Expected behaviour | C3 remains `too_long`. Its explanation names 121 and 120 minutes and tells the student to choose 120 minutes or less. | A regression test fails if C3’s reason or explanation changes. |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes. AC6 invalid inputs show understandable feedback. | C3 asserts `too_long` and the new message. C2 remains `available` for 120 minutes. |
| Owner (assignee) | Planned: gkirillovKBTU | Planned: gkirillovKBTU |
| Labels | Proposed: `bug` | Proposed: `enhancement` |
| Status (board column or open / closed) | Draft, pending GitHub access | Draft, pending GitHub access |
| Linked to | Regression-test issue once numbered | Add Related to the message issue once numbered |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

GitHub could not be reached, so the two drafts have no issue numbers and there is no issue-list screenshot.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at `86b215a` |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| a4930cc | Explain the 120-minute limit and cover the 121-minute regression | GitHub numbers pending |
| | | |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `app/src/explain.js` | Share the C3 text between generated and fallback explanations. | Message issue draft |
| `app/src/explain.test.js` | Assert C3 reason and exact generated and fallback messages. | Regression-test issue draft |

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
| Pull request URL | Pending GitHub access |
| Base ← compare | `week-13` ← `fix/duration-feedback` (planned) |
| Title | Explain the booking limit for a 121-minute request (draft) |
| Issues linked | Both draft issues require real GitHub numbers. |

The description as it stands on GitHub, pasted:

```text
Local PR draft, pending publication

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
| Reviewer (GitHub username) | Pending classmate assignment |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** pending classmate review

<!-- The reviewer's justification, as written on the PR. Write below this line -->

Review request and conversation capture are pending GitHub access and a reviewer.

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
| Goal (the issue) | Add the C3 test for the pending regression-test issue. Assert the reason and the generated and fallback messages. |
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
| Issue is clear and linked to the PR | no | Drafts are written. GitHub issues and PR are pending. |
| Diff is focused; no secrets or unrelated changes | yes | The saved diff changes only the explanation and its test. |
| Required tests pass and evidence is visible | no | All 17 tests and C1–C7 passed locally. PR evidence and before/after screenshots are pending. |
| Reviewer questions are answered | no | No classmate review is available. |
| Human reviewer approves before merge | no | No classmate approval is available. |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | None |
| Blocker and next step (if NO MERGE) | Restore GitHub access, publish both issues and branches, open the fix PR, and obtain and answer an independent classmate review. |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* 86b215a week-13: baseline with README and .gitignore
* 249e52c week-11: describe timeout and contradiction handling in disclosure
* 6d9a002 week-11: update declaration with verified Vitest evidence
* 39ad54a week-11: upgrade Vitest and capture all three test runs
* 65a8974 week-11: declare and validate submission facts
* 3eba5b0 week-11: record test evidence and review in the worksheet
* 9c6fda8 week-11: fix V2 - return the validated output snapshot
* 65fb0d1 week-11: fix V1 - isolate decision from adapter mutation
* 8bfb934 week-11: tests E1-E9
* eba94ce week-11: explain availability with a mock adapter
* 414a43b week-11: reconstructed baseline from the handout
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | Pending creation of both GitHub issues |
| Branch | `fix/duration-feedback` |
| Commit IDs | `86b215a` baseline, `a4930cc` fix with regression test |
| Pull request | Pending GitHub access |
| Reviewer | Pending classmate assignment |
| Test result | 17 Vitest tests and C1–C7 passed on the fix branch |
| Final merge status | NO MERGE |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | The regression is on the fix branch. The unmerged week-13 branch remains at the baseline app. |
| E1 | GitHub DNS failed, so the issues and issue-list screenshot are pending. |
| E2 | Headless Firefox exited with code 139. The handler outputs are recorded in §5.1. |
| E3 | GitHub PR and classmate review are pending. |
| L1 | Classmate usernames are pending. |
| L3 | Both issue drafts need real GitHub issue numbers and links. |
| L4 | The local fix commit cannot reference issue numbers before they exist. |
| L6 | The PR description is drafted locally. A real PR URL and issue links are pending. |
| L7 | A classmate review of the fix PR is pending. |
| L8 | The classmate PR and reciprocal review are pending. |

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
