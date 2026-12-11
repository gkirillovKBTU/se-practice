# Inventory order checker — low-code implementation

## Platform
Target: Google Sheets, free Google account. The attached XLSX was generated with AI assistance as an importable formula-based workbook. Google Sheets import and execution must be verified by the student; no live Google Sheets session was used to create it.

## Setup
1. Open https://sheets.google.com/ with a free account.
2. Import `inventory_checker.xlsx` into a new spreadsheet (File > Import > Upload), or upload it to Drive and open with Google Sheets.
3. Use File > Save as Google Sheets if opened in Office editing mode.
4. In `Inventory checker`, edit A5 (available stock) and B5 (requested quantity). C5 computes status and D5 computes projected remaining stock.
5. Verify the rules and run the previously specified common tests. Record actual observations, not assumed results.
6. Restrict sharing; optionally protect the formula cells and rules from accidental editing using Data > Protect sheets and ranges. Verify these controls in the live sheet.
7. Download the Google Sheets version as Microsoft Excel (.xlsx), which preserves formulas, and put that export in `sis-06/lowcode/`. Capture a screenshot of the actual running sheet in `sis-06/evidence/lowcode-demo.png`.

## Configuration and rules
- A5: numeric integer from 0 to 10000.
- B5: numeric integer from 1 to 10000.
- C5: IF, IFERROR, ISNUMBER, NOT, OR, MOD enforce input validity and check stock sufficiency. Invalid stock is reported before invalid quantity. Valid requests exceeding available stock produce `Insufficient stock`; others produce `Order can be fulfilled`.
- D5: IF displays stock minus quantity only for fulfilled orders, otherwise an empty result.
- Conditional formatting distinguishes successful, insufficient and invalid requests.
- Examples in rows 16–19 are illustrative formula-driven demonstrations, not official test verdicts.
- `Test workspace` accepts the student's existing test inputs and expected results. Verdicts must be entered after actual observation. For repeated cases, use the main checker twice and record both observations.

## Restrictions and scope
- This is a stateless calculator; it does not reserve, persist or deduct inventory, authenticate warehouse users or call external services.
- Spreadsheet editors can change formulas unless protected. No protection or account sharing controls have been verified in Google Sheets yet.
- Spreadsheet input coercion may differ from a code-based interface (e.g. date or numeric text parsing); compare both under the same feature contract.
- No scripts, third-party dependencies, production data or credentials are required.
- The XLSX has functional formulas, but Google Sheets import, screenshots and official test results are not yet completed or claimed. The student must independently inspect, verify and disclose AI assistance.
