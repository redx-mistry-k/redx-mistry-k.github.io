# Project inventory

Audit completed 2 December 2026. The current portfolio has ten personal case studies, four approved professional case studies and 31 directory entries. The linked Dashboards collection is additional supporting work. The 42 included or linked personal entries in the inventory below comprise the ten case studies, 31 tools and one dashboard collection. The assessed exclusions are listed separately. This was a scoped development audit of the portfolio checkout, nearby project roots, named development and Roblox workspaces, and relevant public repositories. Employer-owned projects and unrelated personal folders were outside the source audit.

## Selected Work

| Project | Placement | Implementation and stack | Evidence and status | Source / demo | Screens |
| --- | --- | --- | --- | --- | --- |
| ClipFactory | New lead case study | Go, Wails, React, TypeScript, FFmpeg, SQLite, Whisper. Local editor, timing/crop, highlight candidates, captions and persistent exports. | Personal commercial product in pre-release. Project notes record frontend and FFmpeg integration checks. Gameplay detection is experimental. | Private staging; no public source, installer or demo verified | 6 |
| DocWise AI | Existing, updated | Python, Streamlit, Gemini, MiniLM/Chroma, BM25. PDF/TXT/Markdown, hybrid retrieval, reranking, conversational queries and citations. | Public audit records 75 pytest tests and two separately run Chrome checks. Synthetic adaptive retrieval benchmark: 0.88 recall, 0.92 MRR at top-2 across 37 eligible questions. | [Public source](https://github.com/redx-mistry-k/docwise-ai) | 2 |
| QueryMind AI | Existing, updated | FastAPI, Streamlit, SQLGlot, SQLite/PostgreSQL, Pandas, Plotly. Schema-aware generation, review, validation, execution and charts. | Public README records 62 passing tests. Isolated synthetic demo verified review, explicit approval, 28 returned rows and chart. Provider calls and external PostgreSQL were outside this run. | [Public source](https://github.com/redx-mistry-k/querymind-ai) | 4 |
| MigrateIQ | Existing, updated | Python, FastAPI, PostgreSQL, Docker. File/database/API migration, validation, checkpoints, idempotent loading and reconciliation. | Source acceptance report documents 19 tests and the existing synthetic 10,000-row benchmark, checkpoint recovery and duplicate checks. | [Public source](https://github.com/redx-mistry-k/migrateiq-ai) | 4 |
| RetailScope | New | Python, Streamlit, Plotly, NumPy, Pandas. Stratified samples, allocation comparisons, simulation, weighted estimates, intervals and PDF/CSV export. | Functional local demo with synthetic data. Ran 26 tests with all passing. Independent project with no organisational affiliation. | [Public source](https://github.com/redx-mistry-k/retailscope-dashboard) | 6 |
| SheetForge AI | New | Next.js, TypeScript, FastAPI, SQLAlchemy, PostgreSQL. Workbook model inference, builder, private app and export. | Functional local MVP. Handoff reports 83 backend tests on each database, four frontend tests and local/Docker Chromium checks. | No public source or hosted demo verified | 4 |
| EventPilot | New | Flutter, Dart, Supabase, PostgreSQL. Discovery, unpaid reservations, organiser tools, role restrictions and QR check-in. | Live nonpayable build. Source report records 207 Flutter and nine deployment-tool tests. Disconnected demo used simulated checkout and QR for captures. | [Hosted build](https://krishnaanalytics.in/eventpilot/) | 4 |
| StudioFlow | New | React, Vite, TypeScript, Express, SQLite/PostgreSQL, Docker. Inbox, booking, capacity, sessions, schedules, dashboards and exports. | Seeded local demo documented in public source. Channel and payment flows are simulated. No local runtime check or production deployment confirmed. | [Public source](https://github.com/redx-mistry-k/studioflow) | 0 |
| MADSHIFT | New | TypeScript, Three.js, Rapier, Vite, Blender. Browser driving, garage, telemetry, career unlocks and local progress. | Playable desktop WebGL2 prototype. Tested driving and camera actions in the repository build. Historical validation records 82 unit tests. | [Hosted build](https://krishnaanalytics.in/madshift/) | 3 |
| Steal a Planet | New | Roblox Studio, Luau, Rojo. Training, collectible planets, persistence, upgrades, rebirth, leaderboards and totems. | In development. Historical mocked tests and earlier two-player smoke test. Current multiplayer build and purchases were outside runtime verification. | No authorised public game link verified | 0 |

## Supporting work

| Project | Evidence and availability |
| --- | --- |
| Dashboards | Existing portfolio link and chart screenshot. The original custom dashboard host did not resolve during the audit. The public source includes HR, retail and telecom dashboards. [Public source](https://github.com/redx-mistry-k/dashboards) |
| Booking workflow, usage-based billing, Freshdesk reporting, finance reporting | Existing four approved employer case studies. Individual contributions and portfolio evidence remain in Selected Work. No client repositories, data, deployments or screenshots were accessed. |

## Fun Projects

These are standalone browser tools in the portfolio repository. HTML, CSS and JavaScript are the common stack; individual tools may use browser storage, a client-side library, or an external service. All 31 launch routes returned HTTP 200 locally and on the public host. This verifies the route, with the screenshot report recording which interactions were exercised.

| Project | Category | Placement | Live route | Screens |
| --- | --- | --- | --- | --- |
| Crack the Code | Games & experiments | Existing | [Open](https://krishnaanalytics.in/ccgame/) | 1 |
| Color Guesser | Games & experiments | Existing | [Open](https://krishnaanalytics.in/colorguess/ColorGuess.html) | 1 |
| Clash Upgrade Calculator | Games & experiments | Existing | [Open](https://krishnaanalytics.in/cocupgradetimecal.html) | 1 |
| Be My Valentine | Games & experiments | Existing | [Open](https://krishnaanalytics.in/bemyV/v2/) | 1 |
| BudgetFlow | Everyday tools | Existing | [Open](https://krishnaanalytics.in/monthlyBudget/) | 1 |
| Amount Splitter | Everyday tools | Existing | [Open](https://krishnaanalytics.in/amountSplitter/) | 1 |
| Debt-Free Planner | Everyday tools | Existing | [Open](https://krishnaanalytics.in/debtFreePlanner/debtfree.html) | 1 |
| Good Things Journal | Everyday tools | Existing | [Open](https://krishnaanalytics.in/noteGoodThings/) | 1 |
| No-Sugar Day Tracker | Everyday tools | Existing | [Open](https://krishnaanalytics.in/nosugar/) | 1 |
| Alcohol Calendar | Everyday tools | Existing | [Open](https://krishnaanalytics.in/tipsy_calendar.html) | 1 |
| Saturday Log | Everyday tools | Existing | [Open](https://krishnaanalytics.in/st/) | 0 |
| Translator | Everyday tools | Existing | [Open](https://krishnaanalytics.in/translator.html) | 1 |
| BingeLog | Everyday tools | New | [Open](https://krishnaanalytics.in/BingeLog/) | 1 |
| Focus/30 | Everyday tools | New | [Open](https://krishnaanalytics.in/focus30/) | 1 |
| JSON Superviewer | Data utilities | Existing | [Open](https://krishnaanalytics.in/jsonviewer/v3.html) | 1 |
| Excel to Grouped JSON | Data utilities | Existing | [Open](https://krishnaanalytics.in/excelToJson/v2.html) | 1 |
| Text to Editable Table | Data utilities | Existing | [Open](https://krishnaanalytics.in/remit_adv/) | 1 |
| 7-Digit Number Extractor | Data utilities | Existing | [Open](https://krishnaanalytics.in/7digitsextracter.html) | 1 |
| JSON Column Value Changer | Data utilities | Existing | [Open](https://krishnaanalytics.in/jsonchanger/) | 1 |
| JSON Step Adder | Data utilities | Existing | [Open](https://krishnaanalytics.in/jsonAdder/v2.html) | 1 |
| JSON Timeline Updater | Data utilities | Existing | [Open](https://krishnaanalytics.in/jsonTU/) | 1 |
| Order Data Converter | Data utilities | Existing | [Open](https://krishnaanalytics.in/contoany/) | 1 |
| JSON Newline Fix | Data utilities | Existing | [Open](https://krishnaanalytics.in/delimeterAdder/nextline.html) | 1 |
| SPURL | Work helpers | Existing | [Open](https://krishnaanalytics.in/spurl/) | 1 |
| Power Apps Theme Picker | Work helpers | Existing | [Open](https://krishnaanalytics.in/themeColor/) | 1 |
| Daily Work Log | Work helpers | Existing | [Open](https://krishnaanalytics.in/worklog/) | 1 |
| Trial Balance Processor | Work helpers | Existing | [Open](https://krishnaanalytics.in/AccEffiTool/) | 1 |
| Study Parser | Work helpers | Existing | [Open](https://krishnaanalytics.in/smaker/) | 1 |
| Cover Letter Generator | Work helpers | Existing | [Open](https://krishnaanalytics.in/coverletter.html) | 1 |
| Delagg | Work helpers | Existing | [Open](https://krishnaanalytics.in/delag.html) | 1 |
| Takeaway Manager | Work helpers | New | [Open](https://krishnaanalytics.in/shop/) | 1 |

## Assessed candidates held out or excluded

| Candidate | Decision and reason |
| --- | --- |
| Room Rush | Held pending a project checkout or public demo. A project reference confirms the name, with too little evidence to list its systems. |
| Separate Expense Splitter | Held pending a source or demo. The verified Amount Splitter only performs arithmetic splits; it does not track bills, balances or settlements. BudgetFlow is already listed separately for budgeting. |
| Electricity Consumption Analytics, MCIS Enterprise Automation, VanayaGPT | User identified these as employer/client-owned. Existing approved professional content covers the appropriate work. Source audit and new product listings were out of scope. |
| KLP and Performance OS | Internal or gated scope. Existing routes retained; no public card added. |
| SOP Generator | Document generation workflow found. Disclosure and ownership scope are unclear, and no public route was verified. |
| OpenDots | Third-party upstream and workflow scope need attribution and disclosure clarification. |
| CompareAuto, swatch/showroom tooling and client-facing prototypes | Ownership and disclosure scope were unclear or client-oriented. |
| Project Replay | Extension scaffold with record/replay disabled at the inspected milestone. |
| TwoGraphsDash and alternate utility versions | Limited or overlapping coverage relative to existing dashboards and utility listings. |
| Public Holidays and the fixed-date Countdown Timer | Narrow date-specific deployments. Existing routes retained. |
| Separate Roblox horror prototype | Asset ownership unclear. |
| Local API diagnostics, assessment projects, private finance/automation scripts, job-application automation, workshop fragments, experiments without enough functionality | Excluded from publication. These are counted as candidate groups, not asserted to be a complete census of private repositories. |
