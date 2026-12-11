# TSIS #01 — AI Evidence

Working record. Copy complete turns from the original conversation and add your own evaluation for each required phase. Git checkpoints identify the files produced by implementation and local verification.

## Implementation prompt

```text
Complete rest of implementation checkpoints(deploy is on me) , as I have limited time, make appropriate commits on each step that you do. Don't touch original .mds, just create versions of themselves to satisfy all requirements(fill up values). After completing explain how to launch it and what to deploy
```

Implementation artifacts are in `site/`. The first complete implementation is `e9e7914`, and the test results are in `evidence/local-tests.txt`. Paste the complete assistant response from the original conversation. Student evaluation pending.

## Evidence still needed

| Phase | Source to use |
| --- | --- |
| Planning | Earlier conversation about requirements and the checkpoint plan |
| Implementation | Implementation request above and the full original response |
| Testing | A complete testing exchange and the actual Node test output |
| Debugging | A complete exchange for a reproduced defect |
| Refactoring | A complete exchange for a documented refactor |
| Review | A complete review exchange and the student's verified decisions |

Keep exact prompts, responses and observed outputs. A phase with no complete exchange remains pending.

## Illustrative walkthrough supplied for closeout

The user described the walkthrough as hypothetical, with illustrative dialogue and test outcomes. It provides leads for locating the original records.

| Phase | Topic to locate in the original conversation |
| --- | --- |
| Planning | Assignment review, the fictional profile, language switching, and the voyage plan |
| Implementation | Localized profile content and the first working chain interaction |
| Testing | Local interaction and ending tests, followed by the hosted walkthrough plan |
| Debugging | Fourth pursuer crossing the shoreline near the harbor |
| Refactoring | Keeping sections open and reusing the chain interaction across stops |
| Review | Restoring the voyage heading and retaining the profile name |

Recover the original turns, their dates and tool metadata, and the student's evaluations. The hypothetical closeout establishes no hosted results, participant observations, or student-authored reflection.

## Submission checker review

Phase: review  
Tool: Codex  
Model: not displayed  
Date: 2026-12-12  
Context: The TSIS handout, the repository's working drafts, and the output from both Python submission checkers.

### Prompt

```text
ALL THAT I AKSED SHOULD BE IN DOCUEMNTS TAHT ARE ACTUALLY CHECKED
```

### Response

```text
The filled drafts are now in the actual submission files: `report.md`, `ai-evidence.md`, `AI_USAGE.md`, and `submission.yml`. I saved the original templates as `*-template` copies and ran both checkers directly in `tsis-01/`.

- **Artifact checker: 21 passed, 5 failed.** Remaining items are the deployed mobile screenshot, six original AI exchanges, the exact initial prompt and verified first-output commit, independent tester’s observations, and your 400–600-word reflection. `ai-evidence.md` includes the six supplied exchange topics labeled as illustrative.
- **Submission validator: 8 passed, 6 failed.** Remaining fields are your name, group, student ID, GitHub username, launch date, checker commit, and four honesty declarations. This workspace has no usable Git `HEAD`, so the checker commit must come from the submission checkout.

Both checkers reported zero errors. The five artifact failures are recorded in `submission.yml` and report §9.3.
```

### My evaluation

Student evaluation pending. The results quoted above are historical. The reflection was subsequently restored and L15 now passes.
