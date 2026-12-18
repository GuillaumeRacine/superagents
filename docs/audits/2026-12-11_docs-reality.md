# Super Agents documentation versus reality

This audit found material drift between the published map and the operating workstation. The registries are historical snapshots. They must not supply current command-centre health or a complete “waiting on me” queue.

The main gaps are unresolved skill links, schedules outside the documented owner, an old fleet scoreboard, missing dispatch documentation, and deployment inventory drift. Several documented failures have also been repaired: NightCrew no longer includes the retired voice-memo sections in its default batch.

## Scope and method

- Requested audit: [issue #67](https://github.com/GuillaumeRacine/superagents/issues/67).
- Documentation baseline: `a1f221bbbfe87f9ad3265cb10d597da8100e10fd`, verified equal to GitHub main at the start. The brief's PR #63 refresh is followed by the writing-standard change in PR #66.
- Observation date: December 11, 2026. Commands ran from approximately 16:14 UTC onward. Individual inventories can change during the audit; this is not an atomic fleet snapshot.
- Directly inspected: the office workstation, all canonical MDX pages and JSON registries, runtime configuration metadata, skill manifests, scheduler definitions and state, local repository origins, Vercel project metadata, selected GitHub main records, and Drive root/inbox metadata.
- No runtime repairs, schedule changes, deletions, model-worker dispatches, finance writes, or production deployment were performed. Only the report worktree, GitHub tracking records and PR are changed. Dependencies and build outputs were created inside that worktree for validation.
- Public boundary: private names, repository identifiers, destinations, prompts, content, credentials and machine paths are excluded. Evidence aliases below name owning roots and relative files. Individual census records remain outside this public repository; only aggregate census findings are retained here.
- This is a dated audit, not a replacement registry. Numeric observations below belong to this report's observation window; the existing registries retain their original dates. Proposed registry updates require reconciled definitions and a new observation.

Classification uses the brief's four states: **documented and running**, **documented but missing or dead**, **running but undocumented**, and **drifted**. **Unknown** is an explicit coverage result, not a fifth health verdict. Installed files, loaded processes, scheduler success and delivered outcomes remain separate evidence levels.

## Findings

| ID / item | Docs claim | Observed reality | Status | Evidence path |
|---|---|---|---|---|
| F01 Registry freshness | System and capability snapshots dated November 2; estate snapshot also November 2 | The live verifier fails 17 of 33 comparisons. Matching generated pages do not make the source observations current | Drifted | E01, E02 |
| F02 Codex runtime | Primary delivery runtime, CLI 0.154.0 | CLI version matches; the running Codex session executes this audit. Configured model is `gpt-6-astra` | Documented and running, bounded to this session | E02, E03 |
| F03 Codex personal skills | 84 usable direct skills; zero unresolved entries | 31 resolve and 56 do not. Of those unresolved entries, 55 are missing symlink targets and one directory lacks a direct manifest. This excludes system/plugin skills | Documented but missing or dead for the unresolved entries | E02, E03 |
| F04 Codex plugins / MCP | 23 managed plugin installs, seven configured MCP sections | Historical verifier counts 25 managed plugin installs and seven MCP sections. Cache presence and configuration do not prove every connector works; newer runtime roots are outside that old counting rule | Drifted | E02, E03 |
| F05 Codex scheduling | One paused desktop automation; Hermes default | One definition and no active definitions under the checked automation root | Documented, deliberately paused; no running claim | E02 |
| F06 Claude runtime / catalog | CLI 2.1.316; 89 direct standalone skills; 115 agents; 150 commands; 14 plugins, 12 enabled | CLI 2.1.332; 38 direct skills resolve. Agents, commands, plugin registration/enabled totals, five path rules and three hook files match. Claude desktop/CLI processes exist; subscription review capability is tested separately | Drifted | E02, E03, E15 |
| F07 Hermes runtime | Persistent gateway and scheduler, version 0.17.0 | CLI version matches; gateway launch service has a PID. No gateway restart or outbound delivery test was performed | Documented and running at process level | E02, E04 |
| F08 Hermes profiles / skills | Seven profiles and 118 recursive user skill files | Eight profiles and 120 files under the same historical rule. That rule includes archive files and excludes symlinked directories, so it is not a usable-capability count | Drifted | E02, E03 |
| F09 Hermes schedules | 93 jobs: 38 enabled, 55 paused | 124 jobs: 63 enabled, 61 paused. Enabled latest statuses were 56 `ok` and seven `error`. Thirty-three enabled jobs use local delivery and 30 use Slack destinations. Success is not destination proof | Drifted | E04, aggregate census findings |
| F10 Context inventory | Authoritative automation registry and fleet evidence | Inventory JSON remains a dated artifact; the fleet scoreboard on local disk and GitHub main is generated September 9. Its totals cannot describe today's jobs | Drifted | E05 |
| F11 NightCrew | Nineteen default sections; November 16 failed run; retired voice-memo section still runs | Installed default list has 15 sections, excludes voice-memo processing/dispatch, and has explanatory November 17 repair comments. Latest job status is `ok`, December 11. This does not establish every section's output correctness | Drifted; documented failure superseded | E04, E05 |
| F12 n8n | Retirement unverified; absent from the main runtime/scheduler tables | Installed CLI, loaded launch service with PID, HTTP health returns 200 and `ok`. Read-only SQLite has one enabled workflow with Telegram-trigger and code node types. Execution table is empty | Drifted; running service, workflow outcome unknown | E06 |
| F13 Claude Desktop schedules | Scheduler map omits this surface | Cowork's local-agent-mode registry has zero tasks. Claude Code session scheduling has three tasks, two enabled with December 11 last-run times. The grants file mirrors those tasks and must not be counted again | Running but undocumented, invocation evidence only | E07 |
| F14 launchd / Unix cron | Launch services described as host lifecycle; Hermes owns recurring agent work | LaunchAgent definitions include calendar/interval collectors as well as daemons. User crontab has no uncommented entries. Definitions, loaded state and business output need distinct fields | Drifted | E04, E08 |
| F15 Cash collector launch definition | Generic host service model | One cash-metrics plist fails Python's strict XML parser. Its comment contains a double hyphen. This is a definition-validity finding, not proof that a previously loaded job stopped | Drifted; loaded execution not established | E08 |
| F16 OpenCode / OpenClaw | Both compatibility-only, target binaries absent | OpenCode resolves on PATH. OpenClaw does not. No OpenCode provider call was made | Drifted for OpenCode; OpenClaw absence matches | E03 |
| F17 Companion versions | Gemini 0.34.0; Grok 1.0.40 | Gemini matches; Grok is 1.0.70. Installation does not establish authenticated inference | Drifted for Grok | E02 |
| F18 Shared Firecrawl | Shared broker owns web research access | Status says running; loopback health returns 200 `ok`. No new broker start or 1Password read was needed. Search/extraction execution was not tested | Documented and running at health-endpoint level | E09 |
| F19 Coding worker routes | Pilot; whole-file output; coordinator chooses one route; no automatic fallback | Installed `open-model` command provides a DeepSeek-first route and conditional GLM escalation. Current worker docs also describe exact-edit modes. Both models are L1 for C1/C2 and L0 for other classes in routing state | Drifted | E10 |
| F20 Worker budget | Fixed cumulative trial cap | Installed policy uses a monthly lane profile and a session stop below that cap. Offline status cannot prove remaining provider funds or dispatch availability. No paid call was made | Drifted; provider budget unknown | E10 |
| F21 Jev | No Jev entry in canonical pages or registries | Installed shadow hook calls `typesafe-ai/jev` through Vercel AI Gateway. Local ledger contains two claim/result pairs, including December 11. Code says it cannot change queue decisions and expires December 18 | Running but undocumented, local result evidence | E10 |
| F22 Hermes default routing | Automatic inference stays on subscriptions | Config selects xAI OAuth with Codex OAuth fallback; adaptive routing is disabled. This agrees with the subscription-only narrative. Config is not a provider success test | Documented configuration; inference health unknown | E03 |
| F23 Workspace / vault | Workspace owns new curated text; vault described as older notes only | Both exist. Vault remains a live authority for ISA and outcome records updated after September; describing it solely by note age is incomplete. Context, Workspace and the main vault checkout differ from remote main | Drifted | E11 |
| F24 Storage standard / SSD | Standard 2.7; no active external-storage dependency | Remote main standard is 2.10 and includes one owner-approved active dataset exception. Its checkout is present. Do not generalize this exception to other repositories or catalog copies | Drifted | E11 |
| F25 Storage policy alias | Global instructions point to a Shared Vault alias | That alias is absent. The vault copy of `STORAGE_SYSTEM.md` redirects to Workspace `STANDARD.md`, which exists. No alias was repaired | Documented but missing at the old alias | E11 |
| F26 iCloud | Desktop/Documents sync must be off; provider marker is the policy detector | Both folders carry the CloudDocs provider-domain marker and a detached marker. The policy detector flags them; these attributes alone do not resolve current sync activity. No settings were changed | Drifted policy signal; live sync unknown | E12 |
| F27 Local inbox / Documents | Daily sweeping and no active code in Documents | Top-level metadata inspected: Documents 31 entries, Desktop one, Downloads 14, local system Inbox one; no immediate child Git roots in these four directories. Age/content compliance and deeper trees were not certified | Unknown compliance; bounded inventory complete | E12 |
| F28 Drive | Heavy-file authority; not live-listed in estate snapshot | Existing client successfully listed 66 root items with no next page. All seven checked standard root folders exist; Inbox has 81 direct items. No file bodies, sharing permissions or retention compliance were inspected | Drifted coverage, successful metadata read | E13 |
| F29 Storage Care | Daily deterministic reports, plans and applying jobs | December 11 state includes a plan, an apply result and guard output. Latest inspected apply/guard status is `ok`; apply metadata reports a Drive log copy. No cleaning command was run by this audit | Documented and running; copy receipt not independently reconciled | E13 |
| F30 rclone | Unavailable on host at estate snapshot | Binary now exists; configured remote list contains only a Dropbox remote. This does not establish Google Drive mounting | Drifted | E13 |
| F31 Vercel inventory | Brief expects 28 projects; estate page says Vercel not verified | Three CLI pages and one complete API response account for 49 projects. Production target metadata includes errors, a blocked target, a canceled target and missing targets | Drifted | E14, aggregate census findings |
| F32 Legacy docs deployment | Canonical project is `superagents`; `super_agents` is a separate historical/template repository | `super-agents-docs` still links to `super_agents`, with production-target state `ERROR`; canonical `superagents` is `READY` at the baseline commit. Flag the legacy project for ownership review; no deletion | Drifted / duplicate candidate only | E14 |
| F33 Export access | Markdown corpus and discovery assets intentionally public | Anonymous requests for the canonical root and Markdown export reach a Vercel login page. Final HTTP 200 is the login page, not a successful docs read. Application OAuth behavior behind that platform gate was not tested | Drifted | E16 |
| F34 Portal quality gate | Checks and build gate delivery | Clean install and build pass. Tests and generated documentation checks pass; full `npm run check` fails at dependency audit. Existing main CI is red; issue #43 retains remediation | Documented but failing gate | E17 |
| F35 Operator / accepted-outcome layer | Attention and useful-result contracts proposed, enforcement incomplete | No complete current cross-producer decision queue was demonstrated. Existing source records and job metadata can supply inputs; deliveries and model reviews cannot establish Gui's acceptance | Documented limitation; completeness unknown | E05, E18 |
| F36 Recovery and other devices | Partial recovery readiness; only office host directly attested | No clean-host recovery, credential recovery, studio host or laptop audit was performed. Existing unknowns remain unknown | Unknown, unchanged boundary | E01 |

## Exact runtime comparison

These are the verifier's counting rules, not new definitions of usable capability. Duplicate catalog checks explain why the failure count exceeds the number of distinct changed measurements.

| Measurement | Published | Observed |
|---|---:|---:|
| Codex usable direct personal skills | 84 | 31 |
| Codex unresolved direct entries | 0 | 56 |
| Codex managed plugins in historical roots | 23 | 25 |
| Codex configured MCP sections | 7 | 7 |
| Codex desktop definitions / active | 1 / 0 | 1 / 0 |
| Claude direct agent definitions | 115 | 115 |
| Claude recursive command Markdown | 150 | 150 |
| Claude resolvable direct skills | 89 | 38 |
| Claude registered / enabled plugins | 14 / 12 | 14 / 12 |
| Claude path-rule / hook files | 5 / 3 | 5 / 3 |
| Hermes profile directories | 7 | 8 |
| Hermes job objects / enabled / paused | 93 / 38 / 55 | 124 / 63 / 61 |
| Hermes recursive skill files, excluding directory symlinks | 118 | 120 |

The verifier skipped MoneyOS because its repository parameter was unset. No current financial balance, ledger total, clarification count or contract-acknowledgement count is claimed here.

## Inputs for “waiting on me”

The command centre should distinguish an output to inspect, an agent-owned repair, and an actual owner decision. A failed job must not automatically become a task for Gui. No private question text is published here.

| Producer or source | Output to collect | When Gui is needed | What the audit establishes |
|---|---|---|---|
| Interactive Codex / Claude work | PR, review verdict, checks, deploy evidence and remaining blocker | Scope, irreversible action, new spending/access, or explicit owner acceptance | Current audit is one real Codex output; provider review gate remains separate |
| Hermes enabled jobs | Local artifact or Slack receipt, last success, latest error, next run and owner | Only when a supported job contract names a human action | Private job metadata census retained; seven enabled jobs have a latest error |
| Hermes paused jobs | Pause reason and resume condition | Owner ruling only when that pause contract requires one | Retained in private evidence; do not silently reactivate |
| Claude Desktop scheduled work | Task invocation, artifact and notification receipt | Resolve scheduler ownership/exception if no current approval exists | Two enabled definitions; their last-run timestamps do not prove delivered output |
| n8n | Workflow execution and downstream receipt | Decide retained owner/migration only after dependent-use evidence | Running service and enabled workflow; no retained execution rows |
| launchd collectors and services | Process availability, exit status, produced artifact freshness | Access renewal or policy exception only after diagnosis | Host jobs include scheduled data collection, not just daemons |
| Context fleet scoreboard | Evidence verdict and source time, joined to current job identity | Acceptance of a result, not a stale aggregate | Local and remote scoreboard are old; refresh needs an owning implementation task |
| NightCrew | Per-section proof, fresh output and failure alert receipt | Only a section's unresolved human prerequisite | Latest scheduler status is good; no all-section outcome certification |
| Storage Care | Held/refused actions, plan/result, storage-policy conflict | Explicit rule change or an action outside standing authority | Current receipts exist; do not route ordinary automatic-tier work to Gui |
| Finance (MoneyOS) | Open questions, clarify rows, payables, contract gaps and source freshness | Rulings, source access, money movement; Invest owner remains a documented decision | Source paths are documented; current row contents/counts were not audited |
| Business dashboard / portfolio work | Native metrics, source gaps, owner and approval | Account permission, product direction or acceptance | Dashboard is a derived view; no current business result inferred |
| Research / Company Monitor | Source-bound brief, review, coverage and acceptance | Whether a result was useful; approved rollout | Documentation still distinguishes reviewed output from human acceptance |
| Publishing | Draft, fact/voice checks, approval state and intended channel | Publication approval where the channel contract requires it | No drafts published and no personal details copied |
| Coding workers | Candidate, test result, acceptance receipt and budget coverage | Budget/access change or unresolved requirements | Installed route state inspected; no new paid execution |
| Jev shadow | Prediction, result/cost receipt, later observed rerun result | Continuation/adoption decision after the bounded window | Two recorded results; prediction is not retry or merge authority |
| GitHub / Vercel | Failed checks, blocked deployment, duplicate candidate and live proof | Retirement or new scope after dependencies are checked | Full project metadata census; no destructive cleanup |
| Drive / local inboxes | Filing exception and evidence reference | A true classification/consent question only | Metadata counts only; these are not 81 inferred human tasks |
| ISA / outcome authority | Owner-decision-required records and their evidence | Only Gui can accept outcomes or promote maturity | Existing authority retained; no promotion or closure |

Candidate queue fields: stable source ID, item ID, owning agent, output reference, observation time, source age, state, decision requested, authority class, consequence of waiting, resume condition and verified receipt. These are proposed adapter fields, not an implemented queue or a new product commitment.

Prioritize agent-owned repairs for the broken skills and stale evidence. Escalate only the choices agents cannot make: scheduler exceptions, retirement of a still-used deployment, and owner acceptance. Existing issue #43 owns the red dependency gate.

## Proposed documentation fixes

These are reviewable proposals inside this report. The audit does not edit live runtime definitions or relabel all registry rows as freshly verified.

| Owning source/page | Proposed replacement or change | Required proof before a current-state claim |
|---|---|---|
| `config/system-registry.json`, `config/capability-inventory.json` | Separate installed, resolvable, enabled and tested counts. Record current observations with the same scope and list unsupported/new plugin roots separately | Reconcile catalog entries, then rerun the verifier and generators |
| `app/runtimes/companions/page.mdx` | “OpenCode is installed on the inspected workstation. Its provider operation was not tested. OpenClaw remains absent from PATH.” | Dated executable lookup; provider call only if separately needed |
| `app/automation/nightcrew/page.mdx`, `app/workflows/personal-operations/page.mdx` | Replace the ongoing voice-memo failure statement with the November 17 default-batch repair and a separately dated latest scheduler observation | Installed default list plus scheduler record; section proof for a health claim |
| `app/automation/scheduling/page.mdx` | Add Claude Desktop scheduling, n8n and timed launchd collectors as observed surfaces. Hermes remains the default owner; exception approvals must be linked privately | Unique task IDs, owner and explicit exception/migration record |
| `app/workflows/delegated-coding/page.mdx` | Describe `open-model`, eligible task classes, conditional escalation, exact-edit support and monthly budget semantics | Current installed runner/docs and route state; never infer available budget from offline status |
| Dispatch documentation | Add a Jev subsection: bounded shadow predictions through Vercel AI Gateway, no queue authority, dated retirement/review condition | Code contract and retained result ledger; no efficacy claim from two results |
| `app/context-memory/storage/page.mdx`, architecture and estate storage rows | Link the current standard; say “internal storage by default, with owner-recorded exceptions in the standard” | Remote standard revision and specific exception, without publishing its private physical path |
| Vault/context pages and glossary | State that the vault retains named live authorities while Workspace owns new curated text; avoid a blanket age cutoff | Current canonical routing and source ownership |
| `app/estate/data-sources/page.mdx` | Distinguish current Drive metadata access from content/permission audit; update rclone install status without implying a Drive mount | Metadata-only result and configured remote type |
| `config/estate-coverage.json` | Add a separately dated Vercel/project-origin census. Preserve the old all-repository tree-scan date until that scan is repeated | Full pagination, repository IDs, aliases, live checks and owner review |
| `app/reference/agent-export/page.mdx`, access contract | Resolve why deployment protection gates an export described as public; do not remove protection during an audit | Owner-authorized hosting decision and anonymous response verification |
| `app/automation/fleet-evidence/page.mdx` | Show the scoreboard's actual observation date and coverage; never display its old totals as current | Fresh source generation in a separate authorized task |

## Evidence index and reproduction

Paths below are relative to an owning root, not public download links. Private contents remain private. The audit used existing GitHub/Vercel sessions and the existing Drive client. No 1Password item was read.

| Alias | Owning root / relative path or read-only check | Observed boundary |
|---|---|---|
| E01 | This repo: `app/**/page.mdx`, root guidance, `config/{system-registry,capability-inventory,estate-coverage}.json`, `public/superagents.md` | Source corpus and generated views; coverage manifest below |
| E02 | This repo: `npm run docs:verify-live`, `scripts/verify-live-registry.mjs` | Exit 1; 17 failed and 16 matching comparisons; finance skipped |
| E03 | Codex `config.toml`, `skills/`, plugin cache roots; Claude `settings.json`, agent/command/skill/plugin/rule/hook roots; Hermes `config.yaml`, `profiles/`, `skills/`; executable lookup and process command names | Counts and safe configuration fields only; no secret values printed |
| E04 | Hermes `cron/jobs.json`; `launchctl list`; user `crontab -l` | Job metadata and loaded-service state; no invocation |
| E05 | Context `docs/systems_inventory.json`, `docs/fleet-scoreboard/latest.md`, `scripts/night_crew.py`; same scoreboard from GitHub main | Remote scoreboard blob `83fedab5aa12290ae2cd93ee1aeecc2ddfcdb7f5`; generated September 9 |
| E06 | n8n `database.sqlite` opened with SQLite `mode=ro`; workflow node types, active flag, execution counts; loopback health endpoint | Health 200; one enabled workflow; zero retained executions; no credentials table read |
| E07 | Claude application support: `local-agent-mode-sessions/**/scheduled-tasks.json`, `claude-code-sessions/**/scheduled-tasks.json`, `scheduled-task-grants/**/scheduled-tasks.json` | Separate task and mirrored grant counts; private task names/payloads omitted |
| E08 | User/system LaunchAgents and LaunchDaemons plist metadata; strict parser and loaded labels | Definition inventory only; a parse failure is not a delivery failure |
| E09 | Shared broker `status` and loopback `/health` | Running and HTTP 200; no new start |
| E10 | Hermes `docs/worker_runner.md`, `state/open_models/routing.json`, `scripts/jev_shadow.py`, `state/jev_shadow.jsonl`; `open-model status --offline` | File/config/result evidence; no new paid call; provider funds unknown |
| E11 | Workspace `STANDARD.md` on remote main, blob `a012d0c2b37da9e8787eff645450418d1e1e139f`; vault storage pointer and ISA access; local HEAD versus `git ls-remote origin refs/heads/main` | Local Context `115a0da4e1`, Workspace `1513141559`, vault `c028beb5b1` differed from remote heads at read time; no pull performed |
| E12 | Top-level directory metadata and `xattr` provider/detached markers for Documents/Desktop | No personal file-body scan; active sync not independently established |
| E13 | Storage tool `storage_care/drive.py`, configured existing client, Google Drive files metadata API; Hermes `state/storage_care/`; rclone executable/remote list | Root/inbox metadata only; no cloud mutation; token remains in memory within client |
| E14 | `vercel project ls --scope ensemble-vaults --json`, all pages; `vercel api /v9/projects?limit=100 --scope ensemble-vaults --raw`; local Git origins | Complete 49-project response with null next cursor; target state is not an HTTP health check |
| E15 | Bounded Claude subscription review of the committed report, with tools/hooks/MCP disabled | Final attempt/result is recorded on the PR; merge requires actual Claude review |
| E16 | Anonymous HTTP reads of `https://superagents-docs.vercel.app/` and `https://superagents-docs.vercel.app/superagents.md` | Both reached Vercel login; do not treat final login-page 200 as docs success |
| E17 | Fresh `npm ci --ignore-scripts --no-audit --no-fund`, `npm run check`, `npm run build`, current main Actions run | Tests/docs checks pass, build passes including TypeScript; dependency audit fails with 18 findings. [Existing incident #43](https://github.com/GuillaumeRacine/superagents/issues/43#issuecomment-7627000023) |
| E18 | Published operator, outcomes, program and finance contracts; selected coordination peer updates | Source-discovery only; no human acceptance inferred or private queue copied |

## Mistakes, limits and unresolved evidence

- The original census used unsalted hashes of private names. That did not protect their identities. The individual records have been moved outside this public repository; branch-history removal and remote readback remain release gates.

- The initial Shared Vault path was missing. The canonical storage pointer led to Workspace; no fallback directory was created.
- The first Vercel list returned only one page. Pagination was completed before reporting a total; the brief's 28 was not accepted as fact.
- Initial shallow repository matching followed a retained rollback symlink. Those matches were discarded; the final census excludes symlink roots. No retained SSD link was used as an active checkout.
- Several large read outputs were truncated. Narrative sections were read again in smaller pieces; generated tables were parsed through their source JSON and checked against the generators. A coverage entry means source inspected, not every historical claim re-proven live.
- Two custom coverage assertions failed: the first matched proposed-fix rows; the second omitted the homepage. An exact set comparison against all MDX paths then passed for 58 pages. These assertion failures were audit-check mistakes, not missing source pages.
- The system `python3` lacks `tomllib` and the attempted extended-attribute Python API. Those probes failed; metadata was obtained through narrower reads and `xattr`. No failed probe is counted as passed.
- A guessed Context scoreboard location did not exist. The owning script names `docs/fleet-scoreboard/latest.md`; both that file and remote main were checked before drawing the freshness conclusion.
- Documents/Desktop have detached markers as well as provider markers. The report preserves that ambiguity rather than declaring active iCloud synchronization.
- Drive root/inbox reads do not prove all cloud files are correctly placed or private. No personal content, financial records, message history, credential inventory or browser-profile contents were read for publication.
- Local schedules can update while this audit runs. Last status is one execution signal, not a reliability rate. No schedule was triggered to manufacture fresh proof.
- Deployment targets can be historical, failed or detached from an alias. Only the canonical docs access surface was checked over HTTP; other project health is unknown. Duplicate origins are review candidates, not deletion recommendations.
- The repository census covers bounded declared roots and worktree depth, plus the approved dataset location check. It is not a recursive scan of every disk or every remote repository tree.
- Claude review, CI and PR readback results belong to the PR evidence record. This report alone is not approval to merge, deploy, repair runtimes, or retire a project.


## Aggregate census findings

The deployment census found 49 projects: 41 production targets were ready, two had errors, one was blocked, one was canceled, and four had no target. These states do not establish domain health.

The repository metadata listing contained 171 accessible repositories. The bounded local census found 147 non-symlink checkouts with 45 distinct origin strings. Repository trees were not rescanned. Four groups of deployment projects shared a Git origin; they remain ownership-review candidates.

The Hermes census contained 124 job definitions: 63 enabled and 61 paused. Enabled jobs had 56 latest successes and seven latest errors. Configured delivery was local for 33 enabled jobs and Slack for 30. These counts do not prove delivery or output correctness.

The host census contained 30 service definitions. One cash collector definition failed strict XML parsing. Loaded state was inspected only in the user domain, so system-domain state remains unverified.

Individual deployment, repository, job and host-service records are retained outside this public repository. Their name-derived identifiers have been removed from this report. Unsalted hashes of guessable names do not protect private identities.

## Source coverage manifest

All canonical MDX source files are accounted for. Narrative claims were reviewed; generated tables were checked through their full source JSON and generator comparisons. This is document coverage, not an assertion that every external link, private system or historical outcome was revalidated. Hashes are SHA-256 prefixes of the baseline source bytes.

| Source | Hash | Review mode |
|---|---|---|
| `app/architecture/design-principles/page.mdx` | `c3383c848fdc` | Narrative review |
| `app/architecture/page.mdx` | `748f5689aa53` | Narrative review |
| `app/architecture/sources-of-truth/page.mdx` | `d2a8a105755d` | Narrative review |
| `app/automation/fleet-evidence/page.mdx` | `f0f4f675beb7` | Narrative review |
| `app/automation/nightcrew/page.mdx` | `131d17f3ff98` | Narrative review |
| `app/automation/operator-interface/page.mdx` | `8b4bb12108ed` | Narrative review |
| `app/automation/outcomes/page.mdx` | `bbb8ea3f2a43` | Narrative review |
| `app/automation/page.mdx` | `96e5120269e4` | Narrative review |
| `app/automation/scheduling/page.mdx` | `51c7fd63881c` | Narrative review |
| `app/automation/storage-care/page.mdx` | `17545376ff65` | Narrative review |
| `app/capabilities/agents-subagents/page.mdx` | `49181b96288c` | Narrative review |
| `app/capabilities/browser-computer-use/page.mdx` | `1d6338434652` | Narrative review |
| `app/capabilities/mcp-tools/page.mdx` | `57bb29028db3` | Narrative review |
| `app/capabilities/page.mdx` | `827bbbbdd8e3` | Narrative review |
| `app/capabilities/skills-plugins/page.mdx` | `d26ae0e71098` | Narrative review |
| `app/context-memory/layering/page.mdx` | `d3411592e635` | Narrative review |
| `app/context-memory/page.mdx` | `d81bf39eeaf5` | Narrative review |
| `app/context-memory/storage/page.mdx` | `fa4e14569b92` | Narrative review |
| `app/estate/components/page.mdx` | `707d62ad4a45` | Generated-source and drift checks |
| `app/estate/data-sources/page.mdx` | `26b98df003e6` | Generated-source and drift checks |
| `app/estate/devices/page.mdx` | `99966d5c7126` | Generated-source and drift checks |
| `app/estate/page.mdx` | `d6fe29f63860` | Generated-source and drift checks |
| `app/estate/repositories/page.mdx` | `5fb0bbbb5f41` | Generated-source and drift checks |
| `app/governance/documentation/page.mdx` | `c2cf1371bb57` | Narrative review |
| `app/governance/naming/page.mdx` | `aee8813e8217` | Narrative review |
| `app/governance/page.mdx` | `e174e761c225` | Narrative review |
| `app/governance/permissions/page.mdx` | `b26f0ab4968d` | Narrative review |
| `app/governance/secrets/page.mdx` | `6e703ace6371` | Narrative review |
| `app/page.mdx` | `a7cd5baff04e` | Narrative review |
| `app/recovery/disaster-rebuild/page.mdx` | `d71d2d834a17` | Narrative review |
| `app/recovery/maintenance/page.mdx` | `5006a4f6dac2` | Narrative review |
| `app/recovery/new-device/page.mdx` | `c8634c6486c8` | Narrative review |
| `app/recovery/page.mdx` | `c8308b78cef0` | Narrative review |
| `app/reference/agent-export/page.mdx` | `8a5420d71d28` | Narrative review |
| `app/reference/canonical-sources/page.mdx` | `da668fc0da43` | Narrative review |
| `app/reference/capability-inventory/page.mdx` | `657c23295889` | Generated-source and drift checks |
| `app/reference/glossary/page.mdx` | `ebd4b05f53a8` | Narrative review |
| `app/reference/history/page.mdx` | `4b8becf971a8` | Narrative review |
| `app/reference/improvement-roadmap/page.mdx` | `1f7cb9d0a186` | Narrative review |
| `app/reference/isa-library/page.mdx` | `dd6a190adf78` | Narrative review |
| `app/reference/page.mdx` | `582cce624df1` | Narrative review |
| `app/reference/system-registry/page.mdx` | `857701dff30f` | Generated-source and drift checks |
| `app/runtimes/claude-code/page.mdx` | `57076fd51403` | Narrative review |
| `app/runtimes/codex/page.mdx` | `d3ef01ab7e04` | Narrative review |
| `app/runtimes/companions/page.mdx` | `f73f7949a4b2` | Narrative review |
| `app/runtimes/hermes/page.mdx` | `9c5738e8c2c1` | Narrative review |
| `app/runtimes/page.mdx` | `0cc7fe8c34c1` | Narrative review |
| `app/start-here/choose-a-runtime/page.mdx` | `20f54ecddc1a` | Narrative review |
| `app/start-here/operating-loop/page.mdx` | `a972117b6961` | Narrative review |
| `app/start-here/page.mdx` | `e69e70be67df` | Narrative review |
| `app/workflows/delegated-coding/page.mdx` | `fc53de25ec50` | Narrative review |
| `app/workflows/finance-moneyos/page.mdx` | `6bdba4a5a8af` | Narrative review |
| `app/workflows/page.mdx` | `9fac55a0b173` | Narrative review |
| `app/workflows/personal-operations/page.mdx` | `dc0caca3a891` | Narrative review |
| `app/workflows/programs/page.mdx` | `d9ccbd5b1f53` | Narrative review |
| `app/workflows/project-delivery/page.mdx` | `478f2b65b015` | Narrative review |
| `app/workflows/publishing/page.mdx` | `fd42d1182254` | Narrative review |
| `app/workflows/research/page.mdx` | `d2c314f90df6` | Narrative review |
| `config/capability-inventory.json` | `250c930f2ff2` | Full JSON parsed; claims compared by covered scope |
| `config/estate-coverage.json` | `f18d3e0e36f0` | Full JSON parsed; claims compared by covered scope |
| `config/system-registry.json` | `89fcf63c205f` | Full JSON parsed; claims compared by covered scope |

Supporting reads included README, AGENTS, REPO_MANIFEST, PRODUCT, dashboard operating contracts, the verifier/generators, storage standard, runtime instruction/configuration metadata and the selected canonical evidence named above. Raw private inventories are intentionally not attachments.
