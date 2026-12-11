# SIS #06 — Report

**Name:** Kirillov Grigoriy
**Group:** Monday 16:00-19:00
**Date:** 2026-12-01

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Inventory order checker — checks whether available stock covers a requested order |
| The feature (one line) | Calculate order eligibility and projected remaining stock for one item |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript (ES modules), HTML and CSS, no framework |
| Low-code platform and plan | Google Sheets, free Google account (target) |
| Assistant (tool) | Codex |
| Exact model (with its version, or `not displayed`) | gpt-6-sol |
| Environment (OS, browser, editor, runtime versions) | openSUSE Tumbleweed; Firefox 159.0.1; Codex; Node.js v24.22.1; Python 3.13 series for the checkers |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

A stockroom assistant needs to answer a question before preparing a fictional customer order. Given the quantity shown in a stock count and the quantity requested for one item, can the order be fulfilled in full? Doing the subtraction first can hide data-entry errors. A negative or fractional quantity could make an order look possible even though neither value represents a real count. The checker validates both values, gives a short status, and shows the projected stock balance only when the order can be filled.

The feature covers a single item and treats each check as an independent calculation. An order that takes the stock down to zero is valid, and checking the same pair twice produces the same result. When both inputs are invalid, the stock message takes priority so the operator has a consistent place to start correcting the entries. If the input cannot be evaluated, the checker reports a generic input error and clears the projected balance.

The inputs are fictional whole-unit counts. There is no catalog, account, reservation, payment, inventory write, or connection to a warehouse system. Operators supply the current stock count each time. This scope lets the browser form and the spreadsheet apply the same rules to the same values.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Valid requests within available stock show Order can be fulfilled and the difference, including zero. | normal | T1, T3 |
| AC2 | Valid requests above available stock show Insufficient stock with an empty balance. | normal | T2 | boundary | 0, 1 | Insufficient stock; empty |  |  |  |  |
| AC3 | Invalid stock or quantity yields its field-specific message and an empty balance. Stock takes priority. | invalid input | T4–T6, T9 |
| AC4 | An input evaluation error shows Invalid input and clears the balance. | failure | T8 | error | Input evaluation raises (sheet A5 =NA(); code input reader throws), quantity 1 | Invalid input; empty |  |  |  |  |
| T9 | boundary | 4, 10001 | Invalid requested quantity; empty |  |  |  |  |
| T10 | boundary | -1, 1 | Invalid inventory data; empty |  |  |  |  |
| AC5 | Checking the same pair twice returns the same status and balance. | normal | T7 | repeated | 8, 3 twice | Order can be fulfilled; 5 twice |  |  |  |  |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Available stock is a whole number 0–10000 inclusive. Requested quantity is a whole number 1–10000 inclusive. Browser entries use ordinary decimal notation, with optional sign and surrounding spaces. Spreadsheet values are assessed after cell parsing. |
| Outputs | A status string and a projected remaining stock integer or empty display. |
| Rules | Validate stock first, then quantity. If quantity exceeds stock, return Insufficient stock with no balance. Otherwise return Order can be fulfilled and stock minus quantity. Repeated checks do not deduct stock. |
| Error feedback | Invalid inventory data for invalid stock. Invalid requested quantity for invalid quantity. Invalid input if evaluation raises an error. All three leave the balance empty. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | Stock 12, quantity 5 | Order can be fulfilled; 7 |
| 2 | Stock 0, quantity 1 | Insufficient stock; empty |
| 3 | Stock 4, quantity 0 | Invalid requested quantity; empty |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 12, 5 | Order can be fulfilled; 7 |  |  |  |  |
| T2 | | | | | | | |
| T3 | boundary | 10000, 10000 | Order can be fulfilled; 0 |  |  |  |  |
| T4 | boundary | 10001, 1 | Invalid inventory data; empty |  |  |  |  |
| T5 | invalid | 4, 0 | Invalid requested quantity; empty |  |  |  |  |
| T6 | invalid | text, 2.5 | Invalid inventory data; empty |  |  |  |  |
| T7 | | | | | | | |
| T8 | | | | | | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
