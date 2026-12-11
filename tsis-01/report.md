# TSIS #01 — Report: Vibe-Coded Personal Website

## 1. Setup

The project is Kirillov Grigoriy’s KBTU student portfolio, built as an interactive voyage for TSIS 01. The assignment uses mock values for selected personal fields.

| Field | Recorded setup |
| --- | --- |
| Vibe-coding platform and plan | Codex. The assignment requires free usage. The plan used for the original generation session is unverified. |
| Assistant | Codex |
| Exact model | gpt-6-sol |
| Stack | HTML, CSS, and JavaScript for the static release. Canvas 2D draws the projected 3D scene and WebGL renders the water. An optional Svelte/Vite entry uses the same portfolio controller. |
| Languages | Kazakh (`kk`), Russian (`ru`), English (`en`) |
| Hosting | InfinityFree free-subdomain target. The owner supplied `https://kgirlf.gt.tc/`. See §9 for the release record and verification status. |

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| Baseline field | From the working requirements |
| --- | --- |
| Target audience | Portfolio visitors and assignment reviewers |
| User goals | Read the mock profile and projects in a preferred language, follow the voyage, and find the contact method. |
| Scope | Public, single-page KBTU student portfolio with five stops, pursuit encounters, and a harbor ending. |
| Constraints | 25 MB, desktop and mobile, keyboard operation, three locales and public HTTPS |
| Risks | Motion can impede reading, graphics APIs can fail and contact may expose personal data |
| Exclusions | Authentication and server-side message storage |

### 2.2 Requirements

| ID | Functional requirement |
| --- | --- |
| FR-01 | Show the mock KBTU major and prior school. |
| FR-02 | Present interests and hobbies separately, including extracurriculars. |
| FR-03 | Present achievements and the three individual project entries on one island. |
| FR-04 | Present future study and career plans and a privacy statement. |
| FR-05 | Sail a top-view ship down the route as the visitor scrolls. |
| FR-06 | Reveal a stop by activating its chain. In the animated route, fire at the chain, show it break, and expand the section after impact. Record the stop as reviewed once. |
| FR-07 | Spawn the pursuers associated with skipped islands and let each active pursuer fire during its encounter. At the harbor, dock when no active pursuers remain or show the loss outcome and a link back to the first missed required stop. The education ship wrecks on the reef and does not count against docking. |
| FR-08 | Switch between Kazakh, Russian, and English. Update page text and metadata while retaining the reviewed stops. |
| FR-09 | Validate the reply address and message, then open a prefilled Gmail draft if a dedicated demo inbox is configured. Show a localized unavailable message when the inbox is unset. |

| ID | Quality | Target |
| --- | --- | --- |
| NFR-01 | Responsiveness | Fit a 320px viewport without horizontal scrolling. |
| NFR-02 | Usability | Show the outcome at the harbor. In the loss state, provide a link that takes the visitor directly to the first missed required stop. |
| NFR-03 | Accessibility | Reach and activate each content control by keyboard. With reduced motion or unavailable Canvas, visitors can still reveal all sections and switch languages. |
| NFR-04 | Privacy and security | Publish zero real student IDs, personal phone numbers, or credentials in the site. The static site creates no server-side contact records. |
| NFR-05 | Performance | Keep the deployable files below 25 MB and use the lower-detail ship at phone widths. |
| NFR-06 | Maintainability | Store all three locales under stable section IDs and check key parity. |

### 2.3 User stories and acceptance criteria

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to break a stop’s chain so that I can read its details. |
| US-02 | As a visitor who skipped an island, I want to see the outcome and a return link so that I can finish reviewing the required stops. |
| US-03 | As a visitor aiming for safe arrival, I want to clear all required stops so that I can dock. |
| US-04 | As a multilingual visitor, I want to switch languages so that I can continue the same voyage in my preferred language. |
| US-05 | As a keyboard visitor, I want to activate chains with Enter so that I can read the portfolio without a pointer. |
| US-06 | As a visitor with a question, I want to prepare a Gmail draft so that I can contact the demo inbox. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | Given a closed stop | when I activate its chain | then the details open and progress advances once. |
| AC-02 | US-02 | Given missed stops other than education | when I reach port | then the ship is lost and I can revisit the first miss. |
| AC-03 | US-03 | Given all stops other than education reviewed | when I reach port | then the ship docks. |
| AC-04 | US-04 | Given one reviewed stop | when I switch language | then its state persists and the document language updates. |
| AC-05 | US-05 | Given a focused chain button | when I press Enter | then the details open. |
| AC-06 | US-06 | Given a configured Gmail inbox and valid fields | when I activate Compose | then Gmail opens a filled draft. |

### 2.4 Backlog

| Item | Scope | Priority | Iteration | Deliverable |
| --- | --- | --- | --- | --- |
| Route and locale state | FR-01–04, FR-08 | must | 1 | Localized portfolio stops |
| Chain controls and outcome | FR-06–07 | must | 1 | Reveal controls and ending states |
| Ship and scrolling | FR-05 | must | 2 | Scroll-driven ship position |
| Contact and local verification | FR-09, NFR-01–06 | must | 2 | Gmail compose, production build, and automated checks |
| Distinct encounters and shoreline clearance | FR-07 | should | 2 | Individual pursuit and firing paths, including the education wreck |
| Ocean and harbor detail | FR-05, NFR-05 | could | 2 | Procedural scenery and a harbor village within the release size limit |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | `26c765a` | What personal information should appear? Use mock data. | Recorded the requirements, backlog, and privacy decisions. |
| CP2 Design | 2026-12-11 | `7344bb4` | How should visitors reveal sections? Fire at chains from the stopped ship. | Added desktop and mobile wireframes and the component and sequence diagrams. |
| CP3 Prototype | 2026-12-11 | `e9e7914` | How should the voyage end? Dock after clearing the required stops. | Implemented the multilingual route, chain controls, ship rendering, and outcomes. |
| CP4 Quality | 2026-12-11 | `49a732b` | | Recorded the local tests and documented building and running the site. |
| CP5 Launch | Exact date unverified | `cbd5deaa5295fcc01a44daacee3aca4aeca3548d` | | Public URL reported by the owner, desktop and English captures saved, and `tsis-01-release` bundled. Other launch evidence is listed in §9. |

The dates and hashes for CP1–CP4 are from `voyage-checkpoints.bundle`. Later commits refine pursuit, island clearance, chain animation, profile content, and scenery through `cbd5dea`. The release tag points to that commit in `voyage-checkpoints-tagged.bundle`. See §9.1 for the launch record.

## 3. Task 2 — Content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Education | yes | yes | yes | Original project copy | Project-created |
| Interests | yes | yes | yes | Original project copy | Project-created |
| Hobbies, including basketball and electronics | yes | yes | yes | Original project copy | Project-created |
| Achievements and projects island | yes | yes | yes | Original project copy | Project-created |
| Interactive brain atlas | yes | yes | yes | Original project copy | Project-created |
| Django application on Amazon EC2 | yes | yes | yes | Original project copy | Project-created |
| TRIBE v2 scene explorer | yes | yes | yes | Original project copy | Project-created |
| Study and career plans | yes | yes | yes | Original project copy | Project-created |
| Port and outcomes | yes | yes | yes | Original project copy | Project-created |
| Contact and privacy | yes | yes | yes | Original project copy | Project-created |
| Ships, stop islands, harbor, water, and ocean scenery | n/a | n/a | n/a | Original procedural artwork | Project-created |
| Gmail draft | yes | yes | yes | Google Gmail compose link and localized site form | External service |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Display name, Kirillov Grigoriy | public | Identifies the portfolio owner. |
| KBTU SITE and КГУ «Школа-лицей №66» | public | Provides educational context for the portfolio. |
| Interests, hobbies, projects, and plans | public | Supplies material visitors can explore on the islands. |
| Dedicated demo Gmail address | public | Gives visitors a contact route once a demo inbox is configured. The current release has no recipient configured. |
| Legal identity and student ID | omitted | Academic identifiers belong in the assignment submission where required. |
| Personal email, phone number, and home address | omitted | A demo inbox is sufficient for contact. |
| Grades, identity documents, and private project details | omitted | The portfolio can demonstrate its design with mock content. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on this site | Mitigation |
| --- | --- | --- |
| Oversharing | A published contact address or profile field can be copied. | Publish a demo inbox only if configured and omit real personal identifiers. |
| Copyright | Downloaded ship models or textures could carry reuse restrictions. | Use project-created procedural artwork for ships, islands, and water. |
| False claims | Visitors could treat sample achievements as a real CV. | Treat mock values as sample material and keep the TRIBE v2 example illustrative. The release identifies the profile as sample content in each language. |
| Bias in generated text | Generated wording could stereotype a field or misrepresent a locale. | Keep claims tied to the agreed mock profile, compare meaning across languages, and leave the student language review open. |
| Account security | SMTP or Gmail credentials in a static build would be public. | Use Gmail compose handoff without credentials, authentication, or a mail backend. |

### 3.4 Contact method

The form validates the reply address and message, then puts them in a Gmail compose URL when a dedicated recipient is configured. The visitor reviews the draft and sends it in Gmail. The site does not store messages. The form fields are sent to Gmail in the URL, so use the demo form for ordinary inquiries and keep sensitive details out of it. With the inbox unset, the site shows a localized unavailable message.

## 4. Task 3 — Design

### 4.1 Sitemap and wireframes

```text
Home — student name, language selector, voyage heading
  Portfolio route — Education → Interests → Hobbies
                    → Achievements and projects → Future plans
  Harbor — voyage outcome, contact form, and privacy notice
```

| Wireframe | Editable file |
| --- | --- |
| Desktop | `design/wireframe-desktop.puml` |
| Mobile | `design/wireframe-mobile.puml` |

### 4.2 Diagrams

| Diagram | Kind | Editable file |
| --- | --- | --- |
| Behaviour | Sequence | `design/sequence.puml` |
| Structure | Component | `design/components.puml` |

### 4.3 Architecture

| Area | Implementation |
| --- | --- |
| Page or component structure | The static entry page mounts the portfolio controller. Semantic HTML holds the content and controls, Canvas draws the ships and islands, and WebGL animates the water. The optional Svelte entry mounts the same controller. |
| Navigation | Stable section anchors locate each stop. Scroll position advances the voyage. Activating a chain opens its entry and updates the pursuit state. |
| Language switching | The controller updates labels, section text, error messages, metadata, and the document language in place. |
| Storage | Opened stops are held in memory until the page reloads. Contact messages are handed off to Gmail and are not stored by the portfolio. |

### 4.4 Design decisions

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Switch languages in place | Separate page per language | Keeps route progress while switching. Metadata updates in the browser as part of the switch. |
| 2 | Draw procedural ships, islands, and water | Import a detailed 3D model and textures | Gives control over route geometry and download size. Visual quality depends on the renderer and device. |
| 3 | Use a Gmail compose handoff | Add server-side mail delivery | Works on static hosting without credentials. Visitors send the draft in Gmail. |

### 4.5 Reused components

| Component | Where used | Licence |
| --- | --- | --- |
| Svelte | Optional portfolio wrapper | MIT |
| Vite and the Svelte Vite plugin | Optional development and build toolchain | MIT |

The static release uses browser APIs, system fonts, and original procedural artwork. The Gmail compose page is an external service.

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

The earliest usable site snapshot identified in the bundle is `e9e7914727e2763dfecc9fb2f1a9c89f4fdd83e5` (2026-12-11), **Implement multilingual portfolio voyage and ship rendering**. Its parent is design checkpoint `7344bb4`. `git show --stat e9e7914` records 15 newly added site files, including the entry page, locale dictionary, voyage state and renderer. The next implementation commit, `9a17275`, adds automated tests and changes the rendering fallbacks.

**Recorded implementation prompt**

```text
Complete rest of implementation checkpoints(deploy is on me) , as I have limited time, make appropriate commits on each step that you do. Don't touch original .mds, just create versions of themselves to satisfy all requirements(fill up values). After completing explain how to launch it and what to deploy
```

This request covers the remaining implementation checkpoints. The exact first-generation prompt and the commit preserving the first usable AI output unchanged are still unverified.

### 5.2 Clean-up of the generated code

| Looked for | What was found and changed |
| --- | --- |
| Unused code | Reviewed the observer and drawing paths in `src/portfolio.js`. Commit `9a17275` removed the repeated Canvas context lookup from label rendering and guarded observer setup and teardown. |
| Placeholder text | Compared the prototype and current `src/locales.js`. Commit `8566378` replaced the earlier sample school and project copy with the agreed mock profile. Commit `0d5988c` restored the voyage heading after the profile revision. |
| Fabricated claims | Checked the achievement, project, metadata, and privacy text in all three dictionaries. The current release labels the profile as sample content in metadata and privacy copy. The TRIBE v2 entry is presented as a demonstration. |
| Exposed secrets | Checked `contact-config.js`, the Gmail URL builder, and the artifact checker's secret scan. The deployment ZIP has an empty recipient and Gmail uses no application credentials. |
| Unnecessary packages | Reviewed `package.json`, the static entry and `build.mjs`. Svelte and Vite are optional development dependencies. The static build excludes the Svelte entry and copies the browser files only. Commit `49a732b` clears stale output before copying, and T-26 checks the release size and dependency exclusions. |

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Skip link | navigation | Портфолиоға өту | К портфолио | Skip to portfolio |
| Chain | button | Шынжырды үзу | Разорвать цепь | Break the chain |
| Form error | validation | Жарамды пошта мекенжайы мен хабарлама енгізіңіз. | Введите действительный email и сообщение. | Enter a valid email and a message. |
| Student name in page title | metadata | Кириллов Григорий | Кириллов Григорий | Kirillov Grigoriy |
| Harbor | content | Айлақ | Порт | Harbor |
| Education | content | Білім | Образование | Education |
| Contact | content | Байланысу | Связаться | Get in touch |
| Message | content | Хабарлама | Сообщение | Message |

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Language selector | navigation | Тіл | Язык | Language |
| Voyage heading | content | Бес аялдамалы сапар | Путешествие с пятью остановками | A voyage in five stops |
| Interests | content | Қызығушылықтар | Интересы | Interests |
| Hobbies | content | Хобби | Увлечения | Hobbies |
| Achievements and projects | content | Жетістіктер мен жобалар | Достижения и проекты | Achievements and projects |
| Future plans | content | Болашақ жоспарлар | Планы | Future plans |
| Gmail compose | button | Gmail нобайын ашу | Открыть черновик Gmail | Open Gmail draft |
| Inbox unavailable | validation | Оқу жобасының пошта жәшігі іске қосыларда бапталады. | Учебный почтовый ящик будет настроен перед запуском. | The demo inbox will be configured at launch. |

### 6.2 Review and encoding

| Field | Review record |
| --- | --- |
| How I reviewed the translations and which tools assisted | The Codex source review compared stop titles, project entries, buttons, validation messages, and metadata across the three locale dictionaries. Node tests T-19–T-21 check completeness, matching keys, and the project count. Student review of natural phrasing and phone-width text is pending. |
| How the switch keeps the visitor on the same page | The controller replaces localized text in the current page. The selected stop and reviewed-stop set remain in the mounted controller. Browser walkthrough pending. |
| `lang` attribute per language | The switch sets `document.documentElement.lang` to `kk`, `ru`, or `en`. |
| UTF-8 and Kazakh letters checked on the deployed site | T-25 verifies UTF-8 in the built entry. On the public URL, check the display of ә, ғ, қ, ң, ө, ұ, ү, һ, і and Russian Cyrillic. Deployed result pending. |

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Local results refer to the linked tests in §7.2. The last column identifies the browser checks still needed. A local pass applies to the linked test scope.

| Criterion | Requirement(s) | Local test(s) | Local result | Browser acceptance check |
| --- | --- | --- | --- | --- |
| AC-01 | FR-06 | T-16, T-28 | PASS | Activate a closed chain and verify that its details expand and progress advances once. Pending. |
| AC-02 | FR-07 | T-17, T-29 | PASS | Skip a required stop, reach the harbor, and use the link to revisit the first missed stop. Pending. |
| AC-03 | FR-07 | T-18, T-32 | PASS | Review every required stop, skip only education, and confirm the harbor shows safe docking. Pending. |
| AC-04 | FR-08 | T-19, T-20, T-21 | PASS | Open one stop, switch through all three languages, and confirm the stop stays open and HTML language updates. Pending. |
| AC-05 | FR-06, NFR-03 | T-39 | PASS | The native button and reveal semantics passed source inspection. Firefox could not start, so actual Enter activation and focus transfer remain unverified. |
| AC-06 | FR-09 | T-22, T-23 | PASS | Configure a demo inbox, submit valid fields, and confirm the recipient and message in the Gmail draft. Pending. |

### 7.2 Executed tests

The initial 12 checks ran under Node 24. The expected outcomes are in `site/tests/voyage.test.mjs`; the observed results are in `evidence/local-tests.txt`.

| ID | What was checked | Observed |
| --- | --- | --- |
| T-01 | Initial enemy count | No enemies, sailing |
| T-02 | Skip stops | One enemy per skipped stop |
| T-03 | Review missed stop | Enemy cleared |
| T-04 | Incomplete harbor outcome | Lost |
| T-05 | Complete harbor outcome | Docked |
| T-06 | Stop IDs and text data | All six unique and translated |
| T-07 | UI, validation and metadata keys | Present in every locale |
| T-08 | Gmail query encoding | Recipient and Unicode fields preserved |
| T-09 | Invalid recipient | No generated URL |
| T-10 | Missing Canvas | Null renderer returned safely |
| T-11 | Build entry | UTF-8 and relative files exist |
| T-12 | Deploy files | Under 25 MB, no development dependencies |

Current source rerun. T-01–T-12 above describe the historical run. T-13–T-38 below record the current suite. T-39–T-41 record the closeout accessibility source check, Firefox startup attempt, and public URL attempt.

| ID | Category | Check | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-13 | Navigation | A fresh voyage has no enemies | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-14 | Navigation | Passing unopened stops spawns their enemies in route order | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-15 | Navigation | The combined achievements and projects island controls both ship encounters | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-16 | Navigation | Reviewing a previously skipped stop clears its enemy | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-17 | Navigation | The harbor outcome resolves to lost when there are missed stops | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-18 | Navigation | Completing all five stops resolves to docked | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-19 | Language switching | Every stop ID is unique and has nonempty title, summary and details in all languages | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-20 | Language switching | Three locales expose the same keys, including metadata and form validation | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-21 | Language switching | Each locale has the same three projects with a title and description | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-22 | Forms and links | Gmail compose includes the recipient, reply email, and Unicode body intact | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-23 | Forms and error handling | An empty inbox or a non-Gmail inbox produces no navigation | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-24 | Error handling | Missing Canvas support returns a safe null renderer | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-25 | Links | The browser entry uses UTF-8 and serves relative assets | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-26 | Rendering and voyage logic | The deployable directory stays below the size limit and excludes development dependencies | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-27 | Rendering and voyage logic | Ship easing converges without overshoot and is stable across frame rates | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-28 | Rendering and voyage logic | Projectile travels from the ship to the chain with a continuous arc | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-29 | Rendering and voyage logic | The scene renders ship, shot overlay, sinking and a cleared effect layer | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-30 | Rendering and voyage logic | Pursuers steer into the bend behind the lead vessel | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-31 | Rendering and voyage logic | Clearing one pursuer lets it peel away while the follower retains its course | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-32 | Rendering and voyage logic | Skipping education alone shows a wreck encounter and still permits docking | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-33 | Rendering and voyage logic | The six encounters settle into their own courses and the gunship stays put | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-34 | Rendering and voyage logic | Every active encounter fires at the main ship before its encounter ends | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-35 | Rendering and voyage logic | Pursuing hulls stay west of the painted shore through a fast scroll | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-36 | Rendering and voyage logic | Ship hulls pass between the left and right stop islands | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-37 | Rendering and voyage logic | All stop cards and project subsections have balanced containers | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-38 | Responsive layout (geometry) | Ocean landmarks appear within the opening desktop and mobile viewport | Assertion succeeds | Assertion succeeded | PASS | Node test runner |
| T-39 | Accessibility | Inspect the built chain button and reveal handler | A native button links to the details and the reveal updates accessibility state and focus | All markup and handler assertions passed. Enter activation itself requires a browser. | PASS | Python 3 source check against the static build |
| T-40 | Browser compatibility | Launch Firefox headless against the static entry | Firefox opens the entry and produces a screenshot | Firefox exited with code 139 before rendering | FAIL | Firefox headless in the workspace |
| T-41 | Deployed-site | Run an HTTPS request to the public URL | DNS, TLS and an HTTP response succeed | curl exited with code 6 because the hostname could not be resolved from the workspace | FAIL | curl from the workspace |

### 7.3 Automated checks

The current build and Node test run are logged in [closeout-tests.txt](evidence/closeout-tests.txt).

| Tool | Scope | Observed |
| --- | --- | --- |
| `npm --prefix tsis-01/site test` | Static build and voyage, rendering, locale and contact checks | 26 passed, 0 failed |
| Python 3 source assertions | Native chain button, disclosure association and reveal handler | All assertions passed |
| Firefox headless and curl | Browser startup and hosted reachability | Both attempts blocked before page rendering |

```text
ℹ tests 26
ℹ suites 0
ℹ pass 26
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
```

### 7.4 Manual user test

**Participant record:** An anonymous walkthrough is planned. Direct participant notes are unavailable.

**Task:** Open the portfolio on a phone, switch to Kazakh, and find the interactive brain atlas on the achievements and projects island. Observe whether the participant can open the section without prompting.

**Changes made after project review:** The chain now visibly breaks when the cannonball hits, and the section expands gradually after the break. The “Hide details” button was removed, so the project list stays open after the section is unlocked.

**Verification and retest:** All 26 automated tests passed, including the projectile and section markup checks. The walkthrough and mobile retest remain unverified. The changes above followed project review.

### 7.5 Security and dependability

The website has no authentication or stored messages. Input lengths and email are validated before generating the Gmail URL. The dedicated inbox address is public configuration. The Git bundle preserves the checkpoint history. HTTPS and actual delivery require a deployed site and a configured inbox.

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | URL supplied. TLS verification blocked. | T-41 could not resolve the hostname from the workspace. |
| Input validation | Local checks passed | See T-22 and T-23 in the current run |
| Secret handling | Public inbox configuration | The checked release sets an empty inbox and the checker reports no credential patterns or environment files. |
| Authentication | None | Static site with no login |
| Graceful failure | Local fallback check passed | T-24 exercised missing Canvas support |
| Backup | Bundle and release tag checked | `git bundle list-heads voyage-checkpoints-tagged.bundle` identifies both branches and the release tag at the recorded commit. |

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | Material used in review |
| --- | --- |
| Requirements | Report §2 and the user's decisions about the five-stop route, three languages, chain behavior, and mock content. |
| Repository map | The site source and tests under `site/`, diagrams in `design/`, and checkpoint history in the Git bundle. |
| Constraints | Static deployment, mock values for selected personal fields, keyboard and touch access, and public Gmail configuration without credentials. |
| Relevant files | `site/src/portfolio.js`, `site/src/scene.js`, `site/src/pursuit.js`, `site/src/locales.js`, and `site/tests/voyage.test.mjs`. |

### 8.2 The agentic review

Review brief used for this retrospective pass. The original review prompt remains unverified.

```text
Review the committed portfolio against the report requirements, with attention to security, accessibility, and maintainability. Compare changes with the user's feedback, identify the commits and tests that support each decision, and distinguish static checks from browser observations.
```

The source review found a static Gmail handoff with validation and an empty default inbox. The missing-Canvas fallback has a local test. Keyboard activation and the deployed experience still need direct observation. Locale text is kept apart from voyage state and rendering, which lets translation changes be reviewed independently.

### 8.3 Suggestions and decisions

These are candidate classifications based on the implementation history. The student still needs to verify which suggestions came from the agent review and record their own decisions and reasons.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Visibly split the chain at impact. | accepted | The visible break tells visitors their activation succeeded and links the shot to the reveal. | `874b983`, chain animation evidence, T-28 |
| 2 | Ease the panel open after the chain breaks. | accepted | The gradual expansion gives visitors time to follow the revealed content. | `3e7874a`, T-37 checks the resulting section markup |
| 3 | Give pursuers distinct paths around the main ship. | accepted | Distinct courses make the encounters readable and address the feedback that the ships moved like a queue. | `71c2521`, T-30 and T-33 |
| 4 | Let the fourth ship take a route ahead of the main ship. | corrected | The forward route fit the encounter, but its original approach crossed land. The approach was adjusted and shoreline clearance added. | `4104f9f`, T-35 |
| 5 | Replace the visible voyage heading with the portfolio descriptor. | rejected | The user wanted the existing voyage heading restored. The portfolio descriptor remains in the page metadata and the profile name remains in the header. | `8566378`, `0d5988c` |

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| Field | Available evidence |
| --- | --- |
| Public URL | https://kgirlf.gt.tc/ |
| Final commit | `cbd5deaa5295fcc01a44daacee3aca4aeca3548d` |
| Release tag | `tsis-01-release`, verified at this commit in `voyage-checkpoints-tagged.bundle` |
| Launch date | Exact date unverified. The commit date records source history only. |
| Hosting limitations | Static hosting. The release ZIP has an empty demo inbox, so the contact action is disabled in that build. Production configuration is unverified. |
| Known limitations | The workspace could not resolve the host. The supplied mobile image is a 31 × 42 pixel water crop. The supplied captures lack an address bar, so the deployment URL cannot be confirmed from them. |

### 9.2 Checks on the deployed site

FAIL means the hosted check could not be completed from this environment. T-41 failed before reaching the page, so these verdicts do not establish an application defect.

| Check | Result | Observed evidence |
| --- | --- | --- |
| Every language | FAIL | Hosted switching could not be exercised. The English capture shows localized content. The files named `lang-kk.png` and `lang-ru.png` are byte-for-byte copies of the pursuit and harbor-loss images, respectively. Their filenames alone do not verify language switching. |
| Every navigation path | FAIL | The harbor-loss capture shows a route back to missed sections. The complete hosted route and return link could not be exercised. |
| Every asset | FAIL | The captures show the desktop scene drawing. Hosted responses for CSS and JavaScript could not be verified. The local build check passed. |
| Every form | FAIL | Hosted form behavior was unavailable. The local build leaves the recipient empty. T-22 and T-23 cover Gmail URL generation and invalid or missing inboxes. |
| Mobile | FAIL | The supplied `launch-mobile.png` matches the small water crop. No phone-width walkthrough was observable. T-38 covers local viewport geometry. |

### 9.3 Checks remaining

The checker reported 22 PASS, 4 FAIL, and 0 ERROR.

| Check | Outstanding evidence |
| --- | --- |
| E1 | Full phone-width screenshot of the deployed site |
| A1 | Six original and complete AI exchanges |
| L7 | Exact initial prompt and verified unchanged first output |
| L11 | Independent tester's tasks, observations, and resulting correction |

The hosted evidence limitations in §9.2 still apply.

## 10. Reflection

I wanted the portfolio to feel like a short journey. The ship, islands, and harbor gave me a way to connect the sections through a single interaction. My first idea was to turn every skipped section into a threat to the main ship. During review, I made an exception for the education island. Its pursuing ship runs aground, which reflects my view that visitors can skip my school history and still understand my interests and projects. That decision helped me see how game rules could communicate what I considered important.

The most valuable part of working with an AI coding assistant was being able to review a feature and give specific feedback. Asking for a better animation left a lot open to interpretation. Saying that the chain should visibly split before the panel expands gave the assistant a sequence it could implement and gave me something concrete to assess. I used the same approach with the pursuing ships. When one cut across the harbor island, I could point to the exact problem and describe how that ship should approach. These revisions made me more deliberate about describing behavior before asking for code.

I also learned that an automated check and a visual review answer different questions. A test can check whether opening all the sections leads to safe arrival. I still need to watch the sequence to judge whether the cannon shot, chain break, and panel expansion feel connected. The ocean objects made this especially clear. They existed in the scene, but I could barely see them. Moving some into the opening view addressed a problem I could identify only by looking at the page. That experience changed what I consider sufficient evidence for a visual feature.

Keeping the portfolio in English, Russian, and Kazakh meant reviewing more than the translated sentences. The labels also had to fit at phone width, and switching languages had to make sense during the voyage. I used mock values for selected personal fields and kept the TRIBE v2 project description illustrative so I could show my interests without disclosing an actual project idea. That helped me decide what information a visitor needed to understand the portfolio.

If I started again, I would test one island on a phone before building out the full route. It would give me an early chance to adjust the tap target, reading space, and timing while those changes were still easy to make. I would also record visual review findings alongside the automated results as I went. For the launch, I would ask a first-time visitor to reach the harbor, find the projects, and switch languages without my help. The local tests passed, but the public hostname did not resolve from the verification environment. That left an important gap between having a release ready to upload and being able to demonstrate that it works at the public address.
