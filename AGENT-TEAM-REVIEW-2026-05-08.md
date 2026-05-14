---
title: Agent-team-review av kcs-platform inför git-first KCS
date: 2026-05-08
authors:
  - KCS Program Manager (KCS v6 expertise)
  - Confluence-arkitekt (Cloud REST/storage format)
  - Knowledge Manager (KCS / Diátaxis / DITA / ITIL KM)
  - GitHub-platform-engineer (Actions / GitHub Apps / OIDC)
  - Devil's Advocate
scope: c:\dev\kcs-platform + git-first-kcs-plan-2026-05-08.md
constraint: KCS-ramverket och dess regler ändras EJ. Endast implementation kritiseras.
status: review-only — inga ändringar gjorda i ramverket
---

# Agent-team-review: kcs-platform + git-first-KCS-planen

## 0 — Sammanfattning till Kalle

Du frågade två saker:

1. **Hitta motsägelser, förbättringar, optimeringar i kcs-platform — utan att röra KCS-reglerna.**
2. **Är 4-agent-uppdelningen rimlig, eller ska repot vara en "resource" som andra agenter/repon konsumerar?**

**Teamets sammanvägda svar:**

| Fråga | Svar |
|---|---|
| Är den nuvarande implementationen ren? | Nej. Det finns minst 6 dokumenterbara, line-citerade motsägelser mellan PHILOSOPHY, CONTENT-STANDARD, schema och agent-prompts. Halva Evolve-loopen är vapor (filer som CLAUDE.md refererar till finns inte på disk). |
| Är 4-agent-modellen rimlig? | **Nej, inte längre.** Tre av fem reviewers (Knowledge Manager, Devil's Advocate, GitHub-experten) säger "convert to resource/library". KCS Program Manager och Confluence-experten har inga starka åsikter om partitioneringen men flaggar att `content-analyst` är dokumenterad utan att existera, vilket är systemets eget tecken på att abstraktionen är fel. |
| Är git-first-planen redo att exekveras? | **Inte som den står.** Planen är teknisk-mogen men over-engineered mot ett tomt korpus, har minst 4 stora arkitektoniska antaganden som inte testats (review-gaten, capture-friktionen, multilingual-retrieval, en-bot-identitet i prod), och låser dig till en migrationsväg som blir dyrare än POC:en. Tre konkreta saker bör avgöras innan kod skrivs (se §8). |

**Rekommendation i en mening:** Pausa allt skrivande. Besvara de tre frågorna i §8. Refaktorera kcs-platform till **library + thin coordinator + skill-fragments** (Knowledge Manager-modellen, validerad av Devil's Advocate och GitHub-experten). Gör det *innan* du startar git-first-planens Fas 0a, eftersom planen idag bygger på agent-split:en och behöver justeras om split:en byts ut.

---

## 1 — Per-perspektiv-sammanfattning

### 1.1 KCS Program Manager
> "Above-average personlig-KCS-engineering med riktigt grepp om v6-vokabulär — men ojämn, motsäger sig själv på load-bearing platser, och migration-planen drift:ar hårdare mot publishing-pipeline än nuvarande plattform gör."

Starkast: distribuerat coaching-ansvar (article-author + search-specialist § coaching) — concrete, habit-forming, tied to Core Concept #9. Svagast: License to Modify är halv-implementerat (alla agenter har full skrivrätt men dokumentet låtsas att det finns en spärr). AQI saknas helt; Health Score är inte AQI. `content-analyst`, `evolve-loop.md`, `article-lifecycle.md`, `health-report.md` är dokumenterade i CLAUDE.md men finns inte på disk.

### 1.2 Confluence-arkitekt
> "Den fyra-control-stack:en (banner, space-permission, dry-run, drift-cron) är konceptuellt sund. Det som är bräckligt är detaljerna ingen tänkt på."

Banner-idempotens via textmatch är fel — behöver HTML-comment-marker. `PUT /wiki/api/v2/pages/{id}` kräver `version.number`-fetch — inte beskrivet i planen. Confluence webhooks (`page_updated`) finns men kräver Forge/Connect — det är inte en cron-byte, det är en arkitekturbyte. STYLE-GUIDE-callouts (ERROR/WARNING) renderar inte som Confluence-paneler utan särskild macro-mappning. Mermaid round-trippas inte. Tabellmerges går förlorade. Page-tree, labels, CQL-strategi är ospecificerade — repot publicerar mot en sökyta som inte är designad.

### 1.3 Knowledge Manager
> "Konvertera kcs-platform från agent-host till resource library. De agenter som finns är funktioner i personlighetshattar."

Coordinator är pure indirection (en switch-statement). Agenterna har redan kollapsat — planen utökar `article-author` med PR-creation och `search-specialist` med Confluence+Jira-delegation, vilket bryter Manifest §2 (vilket planen själv erkänner). Kapturen friktionar för mycket — 10 obligatoriska + 8 optional fält dödar capture-in-the-moment. `confidence` ska sättas vid first-reuse-is-review, inte vid capture. DIAGNOSTIC-FRAMEWORK.md är inte KCS — Kepner-Tregoe är problem-solving, inte knowledge-management. Tags som `how-to`, `tutorial`, `reference` (Diátaxis-kvadranter) i KCS-vokabulären är ett konkret läckage som kommer hända i prod.

### 1.4 GitHub-platform-engineer
> "POC-PAT är fine för soloarbete. Single-bot för read+write i prod är ett HIGH-severity-fel som planen redan medger men skjuter till migration. Fixa det i POC."

GitHub App > PAT i prod (1h-token-expiry, per-installation rate-limit-budget). Splitta i `kcs-bot-publisher` + `kcs-bot-validator`. Inga workflows i planen har `permissions:`-block — inheritar repo-default `contents: write`. Inga `concurrency:`-grupper. Pinna third-party actions med 40-char-SHA, inte tag. För 2-3 konsumenter byt Release-asset till **composite GitHub Action** (`uses: crayon/kcs-platform/.github/actions/validate-kcs@<sha>`). För 4+ konsumenter, OCI-artifact i ghcr. **Stark men politiskt laddad rekommendation: spike GitHub Pages + Docusaurus som primary read view i Fas 7.** Det skulle eliminera fyra av fem Confluence-workflows.

### 1.5 Devil's Advocate
> "Den load-bearing antagandet jag dödar först: att en knowledge-base är en software-artifact och därför hör hemma i ett repo optimerat för software-artifacts."

Review-gaten är fictitious vid 50 PR/dag (~3 min/PR cognitive review = LGTM-stamp). Agent-genererade nästan-dubletter passerar för att en polerad PR med grön CI är *mer* sannolikt att merge:as utan kritisk granskning än en rörig. `verbatim_quotes` är band-aid över en multilingual-retrieval-bug som ingen modellerat. 6h drift-cron med 5h-fönster för manual-edit-loss. Schema-pin via personligt GitHub-konto = single point of failure under "POC" som alltid blir 6 månader. Capture-i-momentet kollapsar mot CI-tax på 16:55 fredag. Reuse_count är dead i denna arkitektur eftersom Confluence-läsaren inte triggar increment.

---

## 2 — Konsensus-fynd (där 3+ reviewers säger samma sak)

### 2.1 Agent-split:en är ostabil och bör ersättas av library-mönster
**Reviewers:** Knowledge Manager (explicit), Devil's Advocate (aggressivt), GitHub-experten (implicit via composite-action-rekommendation).

Argument:
- Migration-planen själv erkänner att split:en bryter mot Manifest §2 och dokumenterar split-kriterier istället för att försvara modellen.
- `content-analyst` finns i CLAUDE.md (rad 78, 103), routing (knowledge-coordinator/system-prompt.md:30), CONTENT-STANDARD.md (rad 120) — men inte på disk. Halva Evolve-loopen är dokumentation av icke-existerande agent.
- Coordinator + slash-command + skill-system gör samma routing tre gånger.
- `build-ai-index.py` blev redan library i planen (Steg 9 punkt 7) — samma logik gäller resten.

**Föreslagen library-shape (Knowledge Manager + Devil's Advocate-konsensus):**
```
kcs/
  schema.py            # validate, parse frontmatter
  search.py            # rank(query, articles) -> [hit]
  capture.py           # template_for(jira_issue) -> markdown
  reuse.py             # increment_count, link_to_jira
  health.py            # score(article) -> 0..100
prompt-fragments/
  coach-capture.md     # fragmenterbara, includas av konsumenter
  coach-reuse.md
  coach-improve.md
```

Konsumenter (Zendesk-platform, Atlassian-platform, framtida ServiceNow-agent) imports library + composes prompt-fragments — istället för att delegera till en KCS-agent.

### 2.2 Capture-friktionen är för hög
**Reviewers:** KCS Program Manager (Sufficient to Solve violation), Knowledge Manager (eget kapitel), Devil's Advocate (eget kapitel).

Konkreta hotspots:
- 10 obligatoriska + 8 optional fält i schemat. KCS:s "design good enough to start" är violated av schemat självt.
- `confidence`-rubrik (0.2/0.4/0.6/0.8) kräver review-resonemang vid capture-tid.
- `verbatim_quotes` förväntas extraheras automatiskt från Jira (B7-mitigation) — vilket admittedly says human won't fill it.
- Plan-before-write-gate på *varje* PR dubblar capture-latencyn även för drafts.

**Konsensus-fix:** Endast `Issue + Environment + Resolution + domain + state` ska vara obligatoriska vid capture. Allt annat (confidence, review_date, audience, language, tags) sätts av defaults eller vid first-review.

### 2.3 Confluence-publish-pipelinen är over-engineered mot tomt korpus
**Reviewers:** KCS Program Manager (eget topp-5-fynd #5), Devil's Advocate (eget kapitel), GitHub-experten (Pages-alternativet).

Argument:
- 6 GitHub Actions, 3 Python-scripts, 2 cron-scheman, 7 metadata-filer **innan artikel #2 existerar**.
- `confluence-drift.yml` övervakar noll sidor idag.
- Pages + Docusaurus (GitHub-experten) skulle eliminera fyra av fem Confluence-workflows.
- KCS v6: "Sufficient to Solve" gäller också processen, inte bara artiklarna.

### 2.4 Bot-identitet (single-bot-risken) ska fixas i POC, inte vid prod-migration
**Reviewers:** GitHub-experten (explicit, B1 är "non-negotiable"), Confluence-experten (eget kapitel), Devil's Advocate (schema-pin via personligt konto).

Konsensus:
- POC: två tokens redan från start — `kcs-publisher` (write till KCS-space) + `kcs-validator` (read-only). Ger blast-radius-containment och rätt workflow-mönster från dag ett.
- Prod: GitHub App, inte PAT. 1h-token-expiry, per-installation rate-limit, automatisk JWT-rotation.
- Confluence: behåll API-token-mönster (OIDC-federation till Atlassian Cloud finns inte ännu). Lagra SHA256 av schema-Release-asset i `schema-version.yml` så validation upptäcker tampered Release.

### 2.5 DIAGNOSTIC-FRAMEWORK.md hör inte hemma i kcs-platform
**Reviewers:** Knowledge Manager (explicit topp-5 #2), Devil's Advocate (sista punkten i 2nd-order-effects).

Argument:
- Kepner-Tregoe är problem-solving, inte knowledge-management. Det informerar Solve-loopens steg 3 (Diagnose), men ägandet ligger hos generell troubleshooting, inte KCS.
- Att hosta K-T inuti kcs-platform tvingar konsumenter som *bara* vill ha diagnostik att importera KCS — skapar onödig coupling.
- **Föreslagen åtgärd:** Extrahera till `troubleshooting-platform/` (eller `methodology-shared/`). KCS refererar; äger inte.

---

## 3 — Motsägelser i plattformen (line-citerade, KCS Program Manager)

| # | Var | Vad |
|---|---|---|
| 1 | PHILOSOPHY.md:120-125 vs CONTENT-STANDARD.md:62-72 vs article-schema.json:60 | **Tre olika vokabulärer för "confidence/state".** PHILOSOPHY har 4 numeriska band (0.0-1.0). CONTENT-STANDARD har 4 kategoriska states. Schemat har 5 states. CLAUDE.md:157-163 conflated state med confidence. KCS v6 håller dem som *separata* dimensioner. |
| 2 | CONTENT-STANDARD.md:14-21 vs article-author/system-prompt.md:43-53 vs templates/article-template.md:21-51 vs STYLE-GUIDE.md:64 | **4 vs 5 sektioner, "Environment" vs "Applies to".** Standard säger Issue/Environment/Resolution/Cause. Author-prompt säger 5 sektioner (lägger till Metadata). Template använder "Applies to" istället för "Environment". Style Guide säger "Environment". Tre olika shape-definitioner. |
| 3 | solve-loop.md:51 + article-author §155 vs CONTENT-STANDARD.md:117 vs CONTENT-STANDARD.md:70 | **Tre licens-modeller staplade på varandra.** "All agents have full modify access" + "Experience Based governance by default, no gating" + "Validated state requires Licensed agents". Ingen är fel; men ingen vinner heller. |
| 4 | knowledge-coordinator/system-prompt.md:11 vs lines 72-82 | "I do not handle knowledge directly" vs reads `index.json` and presents stats. Stats är gränsfall, men prompten ska vara explicit. |
| 5 | CLAUDE.md:78, 81-86, 103 vs disk | **Broken references.** content-analyst/, evolve-loop.md, article-lifecycle.md, health-report.md är listade men finns inte. |
| 6 | Schema (article-schema.json) saknar version-fält | CONTENT-STANDARD.md säger den ska "grow over time". Det går inte utan version-fält och changelog-disciplin. |

**Föreslagen åtgärd (no-framework-change):**
- Pick CONTENT-STANDARD som source of truth för state-vokabulär, harmonisera PHILOSOPHY och schema därefter.
- Editera template:n så den exakt matchar CONTENT-STANDARD-shapes (Issue/Environment/Resolution/Cause + Changelog som *out-of-band metadata*, inte content-sektion).
- Antingen bygg de saknade filerna (content-analyst, evolve-loop, article-lifecycle, health-report) eller ta bort referenserna ur CLAUDE.md.
- Lägg version-fält på CONTENT-STANDARD.md och article-schema.json. Bumpa via release-flöde.

---

## 4 — Top 10 prioriterade förbättringar (sammanvägd ordning)

| # | Åtgärd | Reviewers som föreslår | 5-Pillars |
|---|---|---|---|
| 1 | **Konvertera kcs-platform till resource library + slash-command + prompt-fragments**, retire knowledge-coordinator. Behåll article-author/search-specialist endast som *prompt-fragment*-filer som konsumenter inkluderar. | KM, DA, GitHub | M, Sca, Sus, I |
| 2 | **Reconcila motsägelserna i §3** innan något annat. Pick CONTENT-STANDARD som source of truth. Versionera schemat. | KCS PM, KM | M, I, Sus |
| 3 | **Slash capture-friction** till 5 obligatoriska fält. Allt annat sätts post-capture. | KCS PM, KM, DA | I, Sus, M |
| 4 | **Splitta bot-identiteten i POC redan**: kcs-publisher + kcs-validator. GitHub App vid prod. Lagra SHA256 av schema-asset i schema-version.yml. | GitHub, Conf, DA | Sec, Sca |
| 5 | **Defer 80% av Confluence-pipelinen** tills ~20 artiklar finns. Cut Fas 0-3 till: housekeeping + validate-kcs.yml + EN manuell publish. Defer drift, link-reconcile, health-check, dry-run, schema-Release-pinning. | KCS PM, DA | Sus, Sca, Sec |
| 6 | **Bygg de saknade filerna eller ta bort referenserna** (content-analyst, evolve-loop.md, article-lifecycle.md, health-report.md). Halva Evolve-loopen kan inte vara vapor. | KCS PM | I, M |
| 7 | **Extrahera DIAGNOSTIC-FRAMEWORK.md** till troubleshooting-platform/. KCS refererar, äger inte. | KM, DA | M, Sus, I |
| 8 | **Förbjud Diátaxis-tags** (`how-to`, `tutorial`, `reference`) i KCS-tag-vokabulären. Replace med KCS-native facetter (`known-error`, `workaround`, `repro-steps-only`). | KM | M, I, Sec |
| 9 | **Lägg `permissions:` + `concurrency:` på alla workflows** innan de skrivs. Pinna third-party actions med 40-char-SHA. Hardenrunner med egress-policy: audit. | GitHub | Sec |
| 10 | **Confluence-renderable subset i CONTENT-STANDARD.md.** Enumera tillåtna markdown-features + macro-mappning för callouts/code/links/tables. Ersätt text-banner-idempotens med HTML-comment-marker + body-hash i confluence-map.yml. | Conf | M, Sus |

---

## 5 — Disagreements mellan reviewers

| Punkt | Position A | Position B | Min syntes |
|---|---|---|---|
| **Behåll article-author/search-specialist som agenter?** | KCS PM: "fungerande funktionell mappning, behåll med småjusteringar" | KM + DA: "funktioner i personlighetshattar, gör om till library" | KM/DA vinner. KCS PM:s positiva read av agenterna är på *coaching-prompternas* kvalitet — de kan bevaras som prompt-fragments utan agent-shell. |
| **Confluence vs GitHub Pages som primär read view?** | Confluence-experten + plan: behåll Confluence, fixa drift | GitHub-experten: Pages + Docusaurus skulle eliminera 4 av 5 workflows | Pages är arkitektoniskt överlägset för KB-content. Confluence vinner på org-kultur — men det är ett *politiskt* val som ska göras explicit, inte by default. Spike Pages i Fas 7 *innan* du committar mer Confluence-engineering. |
| **`verbatim_quotes` som lösning på multilingual-retrieval?** | Plan + Conf-experten (med tweaks): bevara originalfraser, indexera | DA: band-aid över retrieval-arkitekturproblem | DA flaggar reell risk men `verbatim_quotes` är ändå ett rimligt först-steg. Bättre fix kräver embeddings-baserad multilingual search vilket är out-of-scope nu. Acceptera band-aid:en *medvetet* och dokumentera retrieval-roadmap som öppen fråga. |
| **6h drift-cron acceptabel?** | Plan + Conf-experten: acceptabelt med hash-fingerprint | DA: 5h-window för loss är fatal | För intern KCS-space är 6h fine. För customer-facing skulle inte räcka — men inget customer-facing finns ännu. Hash-fingerprint är non-negotiable; full-body-diff vid 5K sidor sprängar rate-limit. |

---

## 6 — Svar på din direkta fråga: agent-split eller resource?

**Resource. Tydligt.**

Argumentet kort:
1. KCS är en *cross-cutting concern* över ticket-triage / support / incident workflows. Cross-cutting concerns blir bibliotek, inte roller.
2. Agentsplit:en har redan kollapsat i praktiken (article-author + search-specialist gör mer än sin "mission" enligt planen själv).
3. `content-analyst` är dokumenterad i 4 filer men finns inte. Systemet säger åt dig att abstraktionen är fel.
4. Konsumenter (Zendesk-platform, Atlassian-platform) skalar inte i agent-modellen — varje konsument måste delegera till KCS-agenter över process-gränser. I library-modellen importerar konsumenten `kcs.search`, `kcs.capture`, `kcs.health` direkt.
5. Coaching-värdet bevaras genom prompt-fragments (`prompt-fragments/coach-capture.md` etc.) som komponeras in i konsumentens system-prompt. Ingen personlighet förloras.

**Vad som ändras i git-first-planen vid library-modell:**

- Steg 6 (article-author/search-specialist extensions) blir mindre — extension blir en *funktion* i biblioteket, inte ett system-prompt-tillägg.
- Steg 9 row 7 (`build-ai-index.py` som library, inte workflow) är redan rätt mönster — generalisera samma logik till hela platformen.
- Knowledge Coordinator agent kan tas bort. `/kcs <verb>` dispatch:ar direkt.
- Solve-loop-with-pr SOP:n behålls som *workflow-dokumentation*, inte som agent-orkestrering.
- Manifest §2-trade-off:en (Steg 6) försvinner — det finns ingen agent att splittas, bara ett bibliotek att utöka.

**Vad det INTE ändrar:**

- KCS-ramverket. Solve-loop, Evolve-loop, Core Concepts, Principles — allt intakt.
- Article-schema.json, CONTENT-STANDARD.md, STYLE-GUIDE.md, PHILOSOPHY.md, DIAGNOSTIC-FRAMEWORK.md — alla bevaras (men §2.5 föreslår extrahera DIAGNOSTIC).
- Capture/Search/Reuse/Improve som konceptuella aktiviteter — alla bevaras.

---

## 7 — Konsekvenser för git-first-planen

Om library-mönstret antas, bör följande sektioner i `git-first-kcs-plan-2026-05-08.md` revideras:

| Plan-sektion | Föreslagen revision |
|---|---|
| Beslut (rad 17-26) | "AI-funktionalitet byggs in i article-author/search-specialist" → "AI-funktionalitet byggs som library i kcs-platform och konsumeras av valfri agent eller skill via composition." Manifest §2-trade-off-meningen tas bort. |
| Steg 6 — Agent-extensions | Hela sektionen blir "Steg 6 — Library-API och prompt-fragments". Skriv ut publisert API-yta (functions, types, prompt-fragment-filer). |
| Steg 7 — Solve-loop-with-pr SOP | Behålls men formuleras som *workflow*, inte *agent-orkestrering*. trigger_phrases blir slash-commands. |
| Critical files | Lägg till: `kcs/__init__.py`, `kcs/schema.py`, `kcs/search.py`, `kcs/capture.py`, `kcs/reuse.py`, `kcs/health.py`, `prompt-fragments/*.md`. Ta bort eller minska: agent system-prompts (behåll endast som prompt-fragment-tillägg). |
| Phasing | Fas 0a kompletteras med library-extraktion innan housekeeping. Fas 5 (agent-PR) blir Fas 5 (library-PR-API + slash-command-integration). |

**Plan-sektioner som behåller sin kraft oförändrat:**
- Steg 0 (POC-mode konstanter) — gäller fortfarande, transfer-readiness oförändrat.
- Steg 1 (housekeeping — DDC + privata domäner) — oförändrat.
- Steg 2 (kcs-articles-instans) — oförändrat.
- Steg 3 (schema-extension) — oförändrat (men slimmas per §4 punkt 3).
- Steg 4 (språkpolicy + verbatim_quotes) — oförändrat med band-aid-acceptans (§5).
- Steg 5 (skript + Actions) — oförändrat utom permissions/concurrency-fix per §4 punkt 9.
- Steg 8 (governance) — oförändrat.
- Steg 9 (write-path-inventering) — oförändrat, redan stark.

---

## 8 — Tre frågor som ska besvaras innan en rad kod skrivs

Devil's Advocate ställde dessa, KM och KCS PM bekräftar dem.

### 8.1 Vad är 10-sekunders-capture-pathen?
Walk through, med stoppur, en Crayon support-engineer som just löst ett Zendesk-ärende och ska fånga kunskapen. Om svaret innehåller "öppna en branch" eller "vänta på CI" har arkitekturen redan failat Principle 3 (Demand Driven) och Core Concept #1 (Capture in the Moment).

**Hur det ser ut om svaret är "PR-flöde":** systemet är optimerat för agenter, inte människor. Då måste det stå explicit att frontline-capture går via agenten, och planen ska reflektera det.

### 8.2 Vem är reviewer i steady state, och vad är deras realistiska budget per PR?
Tills den här personen är namngiven med veckotid och en PTO-fallback är hela review-gate-premissen fiction. Vid 50 PR/dag à 3 min/PR = 2.5h/dag review. Det är heltid.

**Hur det ser ut om svaret är "agenten reviewar sig själv med en andra modell":** säg det rakt ut. Stoppa kalla det human review.

### 8.3 Är KB:n tre audiences (zendesk/atlassian/crayon-support), eller en (en Crayon support-engineer med ett problem)?
Domain-split:en är en *publishing-concern* som läcker in i *retrieval-modellen*. Användaren vet inte vilken domän deras problem hör till när de söker.

**Hur det ser ut om svaret är "en audience":** halva CODEOWNERS / folder-structure / language-policy-machineriet löses upp. Domain blir bara en tag. Resterande maskineri är litet nog att vara ett bibliotek, inte en arkitektur.

---

## 9 — Risker som planens dubbla Codex-pass missade

Sammanställt från Confluence-experten och Devil's Advocate (Codex-passen täckte inte dessa):

| # | Risk | Severity |
|---|---|---|
| 1 | Confluence `PUT page` kräver `version.number`-fetch innan update — saknas i `publish-confluence.py`-design. 409-konflikter ej hanterade. | HIGH |
| 2 | Banner-idempotens via textmatch är bräcklig. HTML-comment-marker (`<!-- kcs:banner v1 -->`) krävs. | MED |
| 3 | Reviewer-fatigue → rubber-stamp på agent-PR. Confidence-modellen ljuger osynligt. | HIGH |
| 4 | Schema-Release-asset på personligt GitHub-konto under "POC". Kontot stängs / PAT går ut → all validation breaker. | HIGH |
| 5 | Pages alternative as primary read view — eliminating 4/5 Confluence workflows — ej utvärderat. | MED |
| 6 | DIAGNOSTIC-FRAMEWORK i kcs-platform — coupling som tvingar troubleshooting-konsumenter importera KCS. | MED |
| 7 | Multi-language retrieval bortom `verbatim_quotes` — ingen language-detection, ingen synonym-graf, ingen normalisering. | MED |
| 8 | Confluence-storage-format-conversion av STYLE-GUIDE-callouts/code/links/tables — ej specificerad. Editorial drift garanterad. | MED |
| 9 | `reuse_count` är dead i prod (Confluence-läsare triggar inget increment). 80/20-prioritering blir osynlig. | MED |
| 10 | Bot-commits till main + branch protection: ej dokumenterat hur Repository Ruleset-bypass sätts upp. | MED |

---

## 10 — Vad teamet INTE ändrade på (constraint respekterad)

KCS-ramverket och dess regler:
- Solve Loop (Capture/Structure/Reuse/Improve) — intakt
- Evolve Loop (Content Health / Process Integration / Performance Assessment) — intakt
- 4 KCS Principles (Abundance, Create Value, Demand Driven, Trust) — intakt
- 10 Core Concepts — intakt
- Article structure (Issue/Environment/Resolution/Cause) — intakt
- State machine (draft → not-validated → validated → published → archived) — intakt
- Coaching som metodologisk princip — intakt (men flyttas från "agent-personlighet" till "prompt-fragment")
- Sufficient to Solve / Sufficient to Understand — intakt
- License to Modify som *koncept* — intakt (men implementationen behöver harmoniseras per §3 punkt 3)

Förslagen i §4 berör endast *implementation*, inte *metodologi*. Inga KCS-regler har modifierats av detta team.

---

## Appendix A — Filer reviewade

**c:\dev\kcs-platform\:**
- CLAUDE.md, PHILOSOPHY.md, CONTENT-STANDARD.md, STYLE-GUIDE.md, DIAGNOSTIC-FRAMEWORK.md
- workflows\solve-loop.md
- agents\knowledge-coordinator\system-prompt.md
- agents\article-author\system-prompt.md
- agents\search-specialist\system-prompt.md
- templates\article-template.md, templates\article-schema.json
- taxonomy\kcs-domains.json
- .claude\skills\capture-knowledge\SKILL.md, search-knowledge\SKILL.md, kcs\SKILL.md

**Externt:**
- C:\Users\Kalle.Windefalk\Downloads\git-first-kcs-plan-2026-05-08.md (planen själv)

**Saknade filer som CLAUDE.md refererar till:**
- agents\content-analyst\system-prompt.md
- workflows\evolve-loop.md
- workflows\article-lifecycle.md
- templates\health-report.md

---

## Appendix B — Reviewer-perspektiv-citat (för spårbarhet)

Vid framtida diskussion om denna review, citera reviewers så här:

- **KCS PM:** "Reconcile the three confidence/state vocabularies into one canonical mapping table … pick CONTENT-STANDARD as source of truth."
- **Confluence-arkitekt:** "Without a Confluence-renderable subset in CONTENT-STANDARD, every new author finds a new way to break the renderer."
- **Knowledge Manager:** "Convert kcs-platform from agent-host to resource library. The agents that exist are functions in personality hats."
- **GitHub-engineer:** "POC PAT är fine för soloarbete. Single-bot för read+write i prod är HIGH-severity. Fixa det i POC, inte vid prod-migration."
- **Devil's Advocate:** "The plan has solved the wrong problem with extreme rigour. Pause. Build the library. Capture ten real articles with no PRs and no Confluence sync. Then decide what governance you actually need."

---

*Slut på rapport. Nästa steg: besvara §8.1, §8.2, §8.3. Justera planen per §7. Implementera §4 i prioritetsordning.*
