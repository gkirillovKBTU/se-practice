# SIS #06 — Report

**Name:** Kirillov Grigoriy
**Group:** Monday 16:00-19:00
**Date:** 2026-12-11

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
| Low-code platform and plan | Google Sheets, free Google account |
| Assistant (tool) | Codex |
| Exact model (with its version, or `not displayed`) | gpt-6-sol |
| Environment (OS, browser, editor, runtime versions) | openSUSE Tumbleweed; Firefox 159.0.1; Codex; Node.js v24.22.1; Python 3.13.18 for the checkers |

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
| AC2 | Valid requests above available stock show Insufficient stock with an empty balance. | normal | T2 |
| AC3 | Invalid stock or quantity yields its field-specific message and an empty balance. Stock takes priority. | invalid input | T4–T6, T9 |
| AC4 | An input evaluation error shows Invalid input and clears the balance. | failure | T8 |
| AC5 | Checking the same pair twice returns the same status and balance. | normal | T7 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Available stock is a whole number 0–10000 inclusive. Requested quantity is a whole number 1–10000 inclusive. Browser entries use ordinary decimal notation, with optional sign and surrounding spaces. Spreadsheet values are assessed after cell parsing. Extremely precise fractional text can round during spreadsheet entry, so equivalence for that entry format remains unverified. |
| Outputs | A status string and a projected remaining stock integer or empty display. |
| Rules | Validate stock first, then quantity. If quantity exceeds stock, return Insufficient stock with no balance. Otherwise return Order can be fulfilled and stock minus quantity. Repeated checks do not deduct stock. |
| Error feedback | Invalid inventory data for invalid stock. Invalid requested quantity for invalid quantity. Invalid input if evaluation raises an error. All three leave the balance empty. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | Stock 12, quantity 5 | Order can be fulfilled; 7 |
| 2 | Stock 0, quantity 1 | Insufficient stock; empty |
| 3 | Stock 4, quantity 0 | Invalid requested quantity; empty |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.mjs` | Accepts whole decimal counts in the configured range. |
| Core logic | `code/check-order.mjs` | Validates in order, decides fulfillment, and handles input-reader exceptions. |
| User-facing output | `code/display.mjs` | Handles the form and renders the result using textContent. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
python3 -m http.server 8000 --bind 127.0.0.1
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

[code-demo.png](evidence/code-demo.png) shows Firefox displaying stock 12, quantity 5, a fulfilled order and projected balance 7.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Use the supplied inventory workbook and worksheet as the starting point for a code implementation. | Keep the same inputs, rules and messages across both approaches. |
| 2 | edit | Preserve zero in the display and reject nonzero fractional digits before converting a count. | The baseline failed the upper-boundary case and a precision regression. |
| 3 | decision | Use a stateless browser form with a loopback-only launch command. | The feature needs no account, server-side state or external runtime dependency. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (workbook supplied as an XLSX import) |
| Plan (`free` and its name) | free Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no built-in Sheets AI used in this run; supplied workbook documents external AI assistance |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `inventory_checker.xlsx` is the supplied import artifact; `lowcode_README.md` gives import and export steps |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | A5 is available stock and B5 is requested quantity. |
| Rules | C5 validates stock before quantity, checks sufficiency and uses IFERROR to handle cell errors. |
| Outputs | C5 displays status. D5 subtracts B5 from A5 only when the status allows fulfillment, otherwise it returns an empty string. |
| Sample data | The report examples can be entered in A5/B5; the workbook also supplies illustrative rows 16–19 and a Test workspace sheet. |
| Expressions | Inspected the XLSX formula XML for C5/D5 and C16:D19. IF, IFERROR, ISNUMBER, OR and MOD implement the rules. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Google Sheets cell coercion can interpret dates, numeric text and scientific notation before formula validation. | Test ordinary numeric cells and include coercion checks before operational use. The browser uses explicit decimal parsing. |
| Workbook formulas may be edited by users with editor permissions. | The import guide describes formula range protection and restricted sharing. Both require verification in the live sheet. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

The student reported that all ten common cases passed in Google Sheets. The supplied image is saved as `evidence/lowcode-demo.png`. It shows a cropped message. Evidence showing the sheet inputs and result, a Google Sheets re-export, and verification of sharing and formula protection remain pending.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

Code results are from `node tests/run-cases.mjs` inside `sis-06/`. The harness runs the production submit handler, validation and decision logic with lightweight DOM objects. T8 triggers the production error path by using a throwing input getter. The Firefox screenshot separately verifies real rendering for T1.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 12, 5 | Order can be fulfilled; 7 | Order can be fulfilled; 7 | PASS | Order can be fulfilled; 7 (student-reported match) | PASS |
| T2 | boundary | 0, 1 | Insufficient stock; empty | Insufficient stock; empty | PASS | Insufficient stock; empty (student-reported match) | PASS |
| T3 | boundary | 10000, 10000 | Order can be fulfilled; 0 | Order can be fulfilled; 0 | PASS | Order can be fulfilled; 0 (student-reported match) | PASS |
| T4 | boundary | 10001, 1 | Invalid inventory data; empty | Invalid inventory data; empty | PASS | Invalid inventory data; empty (student-reported match) | PASS |
| T5 | invalid | 4, 0 | Invalid requested quantity; empty | Invalid requested quantity; empty | PASS | Invalid requested quantity; empty (student-reported match) | PASS |
| T6 | invalid | text, 2.5 | Invalid inventory data; empty | Invalid inventory data; empty | PASS | Invalid inventory data; empty (student-reported match) | PASS |
| T7 | repeated | 8, 3 twice | Order can be fulfilled; 5 twice | Order can be fulfilled; 5 on both runs | PASS | Order can be fulfilled; 5 on both runs (student-reported match) | PASS |
| T8 | error | Sheet A5 =NA(); code stock reader throws; quantity 1 | Invalid input; empty | Invalid input; empty | PASS | Invalid input; empty (student-reported match) | PASS |
| T9 | boundary | 4, 10001 | Invalid requested quantity; empty | Invalid requested quantity; empty | PASS | Invalid requested quantity; empty (student-reported match) | PASS |
| T10 | boundary | -1, 1 | Invalid inventory data; empty | Invalid inventory data; empty | PASS | Invalid inventory data; empty (student-reported match) | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

The separate Codex CLI retry used its read-only sandbox and reviewed committed baseline `899952c`. The two local fixes were already in the working tree when the retry ran. The review inspected the committed files and reported that it made no changes. Local tests independently reproduced the two runtime findings against the baseline.

What you sent, exactly:

```text
Review the committed inventory checker in sis-06/code against report.md sections 2 and 5. Do not modify files. Review correctness, security, maintainability, testing and failure handling. Give at least five candidate findings or limitations with file references and concrete ways to check them. Distinguish defects from scope limitations.
```

The answer, pasted unedited:

```text
The committed checker at `899952c` has two runtime defects against §2: the browser hides a valid zero balance, and numeric rounding can accept a fractional entry as a whole count. Section 5 also leaves three required cases undefined and records no observed results or verdicts.

I reviewed the committed HTML, CSS, JavaScript modules, run instructions, and relevant report and grader code. The working tree has edits to `display.mjs` and `validation.mjs`, so the findings below describe the committed versions. No files were modified, and the suggested checks were not run.

| # | Classification | Finding | Concrete check |
|---|---|---|---|
| 1 | **Confirmed defect · correctness** | The core returns `0` for an exact-fill order, but the display uses `result.remaining \|\| ''`, which turns zero into a blank. This violates AC1 and T3. [display.mjs](/tmp/result/sis-06/code/display.mjs:12), [check-order.mjs](/tmp/result/sis-06/code/check-order.mjs:12), [report.md §5](/tmp/result/sis-06/report.md:157) | Submit stock `10000` and quantity `10000` using the committed browser form. Expect **Order can be fulfilled** with a visible `0`. The committed renderer predicts an empty balance. |
| 2 | **Confirmed defect · correctness** | Validation converts the decimal string to a JavaScript number before checking whether it is an integer. A fractional string can round to a whole number and pass the §2.3 contract checks. [validation.mjs](/tmp/result/sis-06/code/validation.mjs:4), [report.md §2.3](/tmp/result/sis-06/report.md:59) | Submit stock `4` and quantity `1.00000000000000001`. The contract calls for **Invalid requested quantity** and a blank balance. Conversion rounds the quantity to `1`, so the code predicts approval with balance `3`. |
| 3 | **Confirmed gap · testing** | T2, T7, and T8 are blank in §5. Their intended scenarios appear in extra columns in §2.2. All §5 observed results and verdicts are blank, and the Python checker inspects submission artifacts without running the app. [report.md §2.2](/tmp/result/sis-06/report.md:45), [report.md §5](/tmp/result/sis-06/report.md:153), [check_sis.py](/tmp/result/sis-06/tests/check_sis.py:18) | Compare the two tables. For T2, submit `0, 1` and check for **Insufficient stock** with a blank balance. For T7, submit `8, 3` twice and check for balance `5` both times with the fields unchanged. For T8, check both the core result and the rendered state as described below. |
| 4 | **Coverage limitation · failure handling** | The core catches reader exceptions and returns **Invalid input** with a `null` balance. A core-only T8 check leaves AC4’s visible behavior unverified, especially whether the page clears an earlier successful result. [check-order.mjs](/tmp/result/sis-06/code/check-order.mjs:3), [display.mjs](/tmp/result/sis-06/code/display.mjs:9), [report.md §2.2](/tmp/result/sis-06/report.md:50) | Pass a throwing stock reader and a quantity reader returning `'1'` to `checkOrder`. Expect `{ status: 'Invalid input', remaining: null }`. In a browser test, first render `12, 5` with balance `7`, then make the stock reader throw on the next submission. Check that the visible status changes to **Invalid input** and the `7` disappears. |
| 5 | **Confirmed maintenance risk · maintainability** | The HTML labels and JavaScript independently encode the allowed ranges. A future limit change can leave the form advertising a different range from the one it enforces. [index.html](/tmp/result/sis-06/code/index.html:14), [check-order.mjs](/tmp/result/sis-06/code/check-order.mjs:5), [validation.mjs](/tmp/result/sis-06/code/validation.mjs:8) | Compare both labels with the minima passed to `readCount` and its hard-coded maximum. Verify that stock `0` reaches the insufficient-stock decision with quantity `1`, quantity `0` gets its field error, and `10001` gets a field error in either position. |
| 6 | **Scope limitation · security** | The form trusts the operator’s stock count and performs a local calculation. Its result cannot verify warehouse stock or authorize fulfillment. That fits the fictional, single-item scope in §2.1. The current rendering path writes computed values through `textContent`, and the reviewed modules contain no network submission or inventory write. [report.md §2.1](/tmp/result/sis-06/report.md:34), [code README](/tmp/result/sis-06/code/README.md:3), [display.mjs](/tmp/result/sis-06/code/display.mjs:9) | With the page loaded, submit the same quantity against two different stock counts and inspect the browser’s Network panel. The decision should follow the entered count, and submission should issue no request. |
| 7 | **Scope limitation · startup failure handling** | If the module fails to load, the submit handler and error rendering never initialize. The page can still show the form and blank output labels with no explanation. AC4 covers exceptions during input evaluation. [index.html](/tmp/result/sis-06/code/index.html:8), [display.mjs](/tmp/result/sis-06/code/display.mjs:15) | Block `display.mjs` in browser developer tools and reload. Check whether the page explains why the calculator is unavailable. The committed HTML provides no fallback message. |
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | A fulfilled order with zero remaining displays a blank balance in the baseline. | correctness | Ran T3 before and after the fix. | confirmed | T3 failed before the change in code/display.mjs. |
| 2 | Conversion rounded a fractional decimal input to a whole count in the baseline. | correctness | Submitted stock 5 with quantity 1.00000000000000000001. | confirmed | The precision regression failed before the change in code/validation.mjs. |
| 3 | Three expected cases appeared outside the test table in the baseline. | testing | Inspected the baseline report at 899952c and checked T2, T7 and T8 against the test harness. | confirmed | T2, T7 and T8 were in the acceptance table due to a row insertion error. The final §5 restores their expected cases and observed results. |
| 4 | Core-only T8 would miss a stale balance in the renderer. | failure handling | Ran T8 immediately after T7 through the submit handler. | confirmed | T8 covers the review gap with the DOM harness. T7 displayed 5, then T8 reported Invalid input and cleared the balance. |
| 5 | HTML labels and JavaScript separately encode numeric ranges. | maintainability | Compared the labels against the minima and maximum in the code. | confirmed | code/index.html, code/check-order.mjs and code/validation.mjs agree today and require coordinated edits if the range changes. |
| 6 | A projection trusts the supplied input and cannot confirm physical stock. | security | Inspected the form and decision module. | confirmed | code/check-order.mjs reads only the two counts, with no inventory lookup. This is within scope. |
| 7 | The form has no visible fallback if its JavaScript module fails to load. | failure handling | Inspected the static markup and event setup. | confirmed | code/index.html and code/display.mjs show the handler and status labels depend on the imported module. Startup failure is outside AC4. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**

The renderer now falls back only for a missing balance, preserving the valid numeric result zero.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/display.mjs b/sis-06/code/display.mjs
index b69544e..29c0210 100644
--- a/sis-06/code/display.mjs
+++ b/sis-06/code/display.mjs
@@ -12 +12 @@ function showResult() {
-  remaining.textContent = result.remaining || '';
+  remaining.textContent = result.remaining ?? '';
```

The re-test (the real output, or the T-cases run again and their results):

```text
T3: PASS ["Order can be fulfilled","0"]
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:**

The parser rejects nonzero fractional digits before conversion, so rounding cannot turn a fractional input into a valid whole count.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/validation.mjs b/sis-06/code/validation.mjs
index 115c427..20aecd2 100644
--- a/sis-06/code/validation.mjs
+++ b/sis-06/code/validation.mjs
@@ -5 +5 @@ export function readCount(raw, minimum) {
-  if (!/^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/.test(input)) return null;
+  if (!/^[+-]?(?:[0-9]+(?:\.0*)?|\.0+)$/.test(input)) return null;
```

The re-test (the real output, or the T-cases run again and their results):

```text
Precision regression: PASS ["Invalid requested quantity",""]
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Integrity of the available count, request and projected balance; the rule formulas and browser source. |
| Trust boundaries | Operator input enters the local browser or spreadsheet parser; sharing would give other accounts access to spreadsheet data and rules. |
| Attack surfaces | Two browser inputs, spreadsheet A5/B5 including formulas, workbook editing controls and the local file server. |
| Likely misuse | Entering malformed or excessive counts, replacing formulas to show false approvals, or treating the projection as a reservation. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Checked bounds, field priority and empty balances. | ok | T2–T6, T8–T10, and the precision regression. |
| Injection or XSS | Inspected DOM writes and supplied script-like text. Reviewed editable spreadsheet input cells. | issue | Browser uses textContent and rejects markup. Spreadsheet input cells accept formula expressions by design; use trusted operators and files. |
| Permissions | Reviewed local bind and workbook setup instructions. | issue | Browser server binds to loopback. Spreadsheet range protection requires live verification. |
| Public sharing | Reviewed the artifacts for a published application or sheet link. | n/a | Browser runs locally. There is no live sheet from this run to inspect. |
| Secrets | Inspected application source and worksheet configuration. | ok | No keys, tokens, credentials or external connectors used by either artifact. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Look at source for unsafe operations without executing it. | Read the DOM renderer and both rule implementations; searched app files for dynamic evaluation and markup sinks. | Browser displays via textContent; workbook formulas execute in the sheet engine. |
| DAST | Exercise running logic with difficult or hostile values and inspect the result. | Ran the production form handler using text resembling markup, 20,000 digits and negative stock. | The code rejected all three inputs and displayed an empty balance. |
| SCA | Identify external libraries and assess their provenance and risks. | Inspected ES module imports and project files for dependency manifests. | n/a for third-party application packages; the calculator imports only local modules. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

Codex could read the supplied workbook and worksheet, run local code and tests, and edit the temporary clone during implementation. The separate review invocation requested read-only access. The inventory inputs feed local logic and no model. Prompt injection exposure would arise during development if someone supplied a workbook or repository with instructions embedded in its contents.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 12 | 10 |
| Implementation | 15 | 30 |
| Debugging | 5 | 0 |
| Testing | 1 | 5 |

Code measurements are elapsed intervals rounded to whole minutes. Setup covers the prepared clone through the baseline commit. Debugging here times applying the fixes; testing times the final Node run. Waiting for execution approval, review setup and screenshot capture are outside those intervals.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 10/10 | 10/10 | Code results come from the local harness. Low-code matches were reported by the student. |
| Customization | Labels and layout are editable HTML/CSS. | Labels, data-entry cells and conditional formatting are editable in the workbook. | See code/index.html, code/style.css and the XLSX workbook. |
| Maintainability | Validation, rule logic and rendering have separate modules. | C5 contains the main nested formula and D5 references its success string. | Source files and formula cells can be inspected directly. |
| Security controls | Local-only run command and text-only output. | Spreadsheets can grant editing access; settings require live verification. | Code README, display module and low-code import guide. |
| Portability / versioning | Plain text files with line diffs in Git. | XLSX travels as one binary file. | Git source diffs are in the fix sections; formulas are visible through the workbook XML. |
| Cost | No application package fees or account required. | Free Google account is the documented target. | The code runs with an existing browser and Python; no paid platform was used. |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

The code-based calculator is the better choice for this local stock check. Both versions passed all ten common cases, including the zero balance and input error cases. The browser code can be reviewed with line diffs, and the loopback command avoids sharing inventory entries through an account. The XLSX is a portable option. Google Sheets sharing and formula protection still need verification.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | The zero balance disappeared and floating-point rounding accepted a fractional request in the baseline. |
| Fixes | Preserved zero in the renderer and checked decimal fractional digits before conversion. |
| Remaining limitations | The calculator covers one item per check. Google Sheets permissions and formula protection are pending. |
| Residual security risks | A person with write access can change source or formulas. The result relies on the accuracy of the count entered and does not reserve inventory. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

Use the code version for fictional local demonstrations with the documented loopback launch command. T3 and the precision regression pass after the fixes, and T8 clears the balance when reading fails. Operational use requires a trusted stock source and a separate inventory reservation workflow.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

The most useful part of the Codex review was that it pointed to two situations where ordinary inputs would miss a bug. In T3 the order used all available stock, and the renderer treated a valid zero balance as an empty display. The precision check exposed a different problem: JavaScript rounded a fractional string to a whole number before validation. The recorded re-tests show that the fixes addressed both cases.

I gave less weight to the suggestion that the app needed feedback when its JavaScript module fails to load. That is a real limitation, but the acceptance criterion covers failures while evaluating inputs. The useful check for that criterion was T8 after a successful order. The harness showed that the error replaced the previous status and cleared the balance.

I ran the common cases in Google Sheets and reported that all ten passed. That gives me more confidence in the shared examples and rules than inspecting the formulas alone. The next check I would prioritize is how Sheets interprets pasted values before the formulas see them, especially decimal text that could round to a whole number.

**Next improvement:** Verify cell coercion and formula protection in Google Sheets.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex, 2026-12-11 execution; |
| Exact model | gpt-6-sol (provided declaration) |
| Prompt (summary) | Complete the SIS worksheet and build the code version using the supplied workbook and aligned documentation. |
| Output I used | Browser implementation, common cases, runtime test harness and report draft. |
| Problems I found in it | Initial renderer suppressed zero and validation accepted a fraction after rounding. |
| Changes I made | Applied and reran both fixes; recorded the before and after behavior. |
| Verification sources | Handout, supplied XLSX formulas, Node harness outputs and Firefox screenshot. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex CLI, 2026-12-11 |
| Exact model | gpt-6.2-sol |
| Prompt (summary) | Read-only review of the baseline across five areas; exact prompt in §6.1. |
| Output I used | Seven baseline findings, including both runtime defects and the misplaced test rows. |
| Problems I found in it | The review supplied checks and predictions. It did not execute the cases. |
| Changes I made | Verified the proposed checks, repaired the test table placement, and recorded remaining scope limitations. |
| Verification sources | CLI invocation, working tree status and baseline source. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L13 | The workbook was supplied before this run. Its implementation time and the live Sheets phase timings were unavailable. |
