# KCS Platform - Knowledge-Centered Service

AI-driven knowledge management using KCS methodology to capture, structure, reuse, and improve knowledge across all domains.

## Required Reading

**IMPORTANT**: Before creating or modifying anything in this project, read and follow:
- **[5 Pillars Framework](../claude-architects/PRINCIPLES.md)** - Strategic framework for all decisions
- **[PHILOSOPHY.md](PHILOSOPHY.md)** - KCS principles and core concepts
- **[CONTENT-STANDARD.md](CONTENT-STANDARD.md)** - Article structure rules and content standards (Evolve Loop)
- **[STYLE-GUIDE.md](STYLE-GUIDE.md)** - Writing and formatting rules for article content
- **[DIAGNOSTIC-FRAMEWORK.md](DIAGNOSTIC-FRAMEWORK.md)** - Kepner-Tregoe diagnostic methodology (Solve Loop troubleshooting)

All work must align with the **5 Pillars**: **[M]** Maintainable, **[Sus]** Sustainable, **[Sec]** Secure, **[Sca]** Scalable, **[I]** Intuitive.

When creating or modifying, always confirm principle alignment:
```
**Principles Applied**:
- [M] Maintainable: <explanation>
- [Sus] Sustainable: <explanation>
- [Sec] Secure: <explanation>
- [Sca] Scalable: <explanation>
- [I] Intuitive: <explanation>
```

## Overview

KCS Platform is a **reactive** knowledge management system — knowledge is captured when problems are solved, not created proactively. For proactive documentation (tutorials, how-to guides, reference, explanations), use the [Diátaxis Platform](../diataxis-platform/CLAUDE.md).

KCS captures, structures, reuses, and improves knowledge across the Crayon platform domains: Zendesk (ZS space), Atlassian user-facing (AKE), and Atlassian internal (ASTS).

The platform follows the **KCS v6 methodology** with two loops:
- **Solve Loop** (daily work): Capture, Structure, Reuse, Improve
- **Evolve Loop** (periodic review): Content Health, Process Integration, Performance Assessment

All KCS articles are written in **English** per `OPERATIONS.md §2.4` (corporate language). Platform code, schema, and documentation also in English.

---

## Architecture: Platform vs Articles

This system follows a **standards/store** architecture where the standards
live locally and the store is Confluence:

```
+-------------------------------------------------------------+
|  STANDARDS (kcs-platform/ - this repo)                       |
|  Methodology (PHILOSOPHY, CONTENT-STANDARD, STYLE-GUIDE),    |
|  taxonomy, templates, agent prompts, diagnostic framework    |
|  No knowledge data — only how knowledge should be produced   |
+------------------------------+------------------------------+
                               | governs
                               v
+-------------------------------------------------------------+
|  STORE (Confluence: ZS / AKE / ASTS spaces)                  |
|  All KCS articles live here. Search via Search-KcsSpaces.    |
|  Capture via New-KcsDraft. Update via Update-PageContent.    |
+-------------------------------------------------------------+
```

**Why this split?**
- Standards are versioned in git, evolve slowly, are read by every agent at session start.
- Store is in Confluence where articles get found by humans and Atlassian search, not just by AI agents.
- Reuse counts and lifecycle state are tracked at the Confluence/Jira layer (KCS linked article custom field), not in a parallel local index.

---

## Platform Structure

```
kcs-platform/
+-- CLAUDE.md                    # You are here
+-- PHILOSOPHY.md                # KCS principles and core concepts
+-- CONTENT-STANDARD.md          # Article structure rules (Evolve Loop, grows over time)
+-- STYLE-GUIDE.md               # Writing and formatting rules for article content
+-- agents/
|   +-- knowledge-coordinator/   # Entry point routing
|   +-- article-author/          # Create, format, improve articles
|   +-- search-specialist/       # Search, reuse, link articles
+-- workflows/
|   +-- solve-loop.md
|   +-- evolve-loop.md           # (placeholder — Phase 4 not implemented)
|   +-- article-lifecycle.md
+-- templates/
|   +-- article-schema.json
|   +-- article-template.md
+-- taxonomy/
|   +-- kcs-domains.json
+-- scripts/
```

---

## Agents

Each agent has a specific role in the KCS methodology. Read their system prompts before assuming their persona.

| Agent | Role | KCS Phase | Key Constraint |
|-------|------|-----------|----------------|
| **Knowledge Coordinator** | Routes to correct agent | Entry point | Does not handle knowledge directly |
| **Article Author** | Creates/formats articles, coaches on capture quality | Capture, Structure, Improve | Schema compliance, domain and tag classification |
| **Search Specialist** | Searches and ranks results, coaches on reuse habits | Reuse | CQL search across ZS/AKE/ASTS, prompts review |

(A Content Analyst for the Evolve Loop was specced but not implemented —
see `AGENT-TEAM-REVIEW-2026-05-08.md`.)

Coaching responsibilities (KCS Core Concept #9) are distributed across Article Author and Search Specialist rather than held by a separate Coach agent.

### Agent Files

KCS agents are **methodology prompts loaded by skills**, not Claude Code `subagent_type`s. There is intentionally no `.claude/agents/` shim and no `SPEC.md` — these aren't agents Kalle spawns via the Agent tool. They are content libraries that skills (`/kcs capture`, `/kcs search`, `/kcs router`) Read at runtime to adopt the right persona for a given KCS phase.

- `agents/{agent-name}/system-prompt.md` — Core instructions, loaded by skills via Read
- `agents/{agent-name}/protocols/*.md` — Specific procedures referenced from system-prompts
- `agents/{agent-name}/templates/*.md` — Output templates

**Contrast with Atlassian-platform / Zendesk-platform**: those repos use a two-tier layout (`.claude/agents/<name>.md` shim + `agents/<name>/{SPEC,system-prompt}.md` content) because their specialists are spawned daily as `subagent_type`s from Kalle's session. KCS agents are not — they're methodology personae adopted by skills, so the shim/SPEC tier would be dead weight here.

---

## KCS Solve Loop

The daily workflow for knowledge management:

```
1. CAPTURE
   Session produces knowledge -> /capture -> draft page in Confluence
   (Search-KcsSpaces.ps1 first; New-KcsDraft.ps1 to create)

2. STRUCTURE
   Draft -> reviewer validates against CONTENT-STANDARD -> "Validated"
   parent in Confluence (manual move; no automation yet)

3. REUSE
   Question -> /search -> Search-KcsSpaces.ps1 -> present URL ->
   on Jira close: Set-KcsLinkedArticle.ps1 records the reuse

4. IMPROVE
   Reuse + new info -> Update-PageContent.ps1 -> page version increments
```

## KCS Evolve Loop

Periodic assessment (recommended monthly via `/kcs health`):

```
1. CONTENT HEALTH
   Health score per article: freshness + accuracy + usage + completeness

2. PROCESS INTEGRATION
   Capture rate, reuse rate, improvement rate

3. PERFORMANCE ASSESSMENT
   Trends in knowledge base growth, quality, and coverage
```

---

## Article Lifecycle

```
draft --> not-validated --> validated --> published --> archived
  |            |                |              |
  +------------+----------------+--------------+---> archived
```

| State | KCS Confidence | Meaning |
|-------|---------------|---------|
| `draft` | Work in Progress | Problem captured, no resolution yet |
| `not-validated` | Not Validated | Has resolution but lacks confidence or compliance |
| `validated` | Validated | Resolution confirmed, content standard compliant |
| `published` | Validated + Shared | Proven through reuse, shareable externally |
| `archived` | Archived | Logically removed, preserves links and history |

See **[CONTENT-STANDARD.md](CONTENT-STANDARD.md)** for full state transition rules and governance.

---

## Data Locations

Articles live in Confluence — there is no local article store. The local
`kcs-platform/` repo holds the standards and tooling references that
agents read; the actual KB content is in Confluence.

| Type | Location |
|------|----------|
| Platform (this repo) | `C:\dev\kcs-platform\` (CONTENT-STANDARD, STYLE-GUIDE, DIAGNOSTIC-FRAMEWORK, taxonomy, templates) |
| Article store | Confluence spaces `ZS` (Zendesk), `AKE` (Atlassian users), `ASTS` (Atlassian internal) at `https://crayon-group.atlassian.net/wiki/` |
| Search | `C:\dev\Atlassian-platform\scripts\confluence\Search-KcsSpaces.ps1` (CQL across all 3 spaces) |
| Create draft | `C:\dev\Atlassian-platform\scripts\confluence\New-KcsDraft.ps1` (parameterized) |
| Update existing | `C:\dev\Atlassian-platform\scripts\confluence\Update-PageContent.ps1` |
| Page fetch | `C:\dev\Atlassian-platform\scripts\confluence\Get-ConfluencePage.ps1` |
| Reuse tracking | Jira "KCS linked article" custom field via `C:\dev\Atlassian-platform\scripts\jira\Set-KcsLinkedArticle.ps1` |
| Diátaxis Platform | `C:\dev\diataxis-platform\` (proactive doc framework — separate from KCS) |

---

## Domains

Knowledge is organized by Confluence space, then sub-classified via domain
tags from `taxonomy/kcs-domains.json`:

| Domain | Primary space | Description |
|--------|---------------|-------------|
| `zendesk` | ZS | Zendesk product, agents, brands, triggers, automations |
| `atlassian-user-facing` | AKE | End-user JSM portals, Confluence usage, Tempo time logging |
| `atlassian-internal` | ASTS | Internal Jira/JSM/Confluence configuration & agent-platform admin |

Articles live in Confluence — there are no local `articles/` folders.

---

## Commands

| Command | Description |
|---------|-------------|
| `/kcs` | Main KCS command (capture/search/browse) |
| `/capture` | Capture knowledge from current session |
| `/kunskapsbank` | Search the knowledge base |
| `/diagnose` | Drive Kepner-Tregoe Rational Process for non-trivial troubleshooting |

---

## Language Policy

- **All KCS articles**: English (per `OPERATIONS.md §2.4` — corporate language)
- **Platform code, schema, documentation**: English
- **Metadata keys and values**: English (domain names, state names)

---

## Getting Started

1. Read `PHILOSOPHY.md` to understand the KCS principles and core concepts
2. Use `/kcs search` (or `/kunskapsbank`) to find existing articles before solving
3. Use `/kcs capture` (or `/capture`) to save new knowledge — pushes a draft to Confluence
4. Use `/diagnose` for non-trivial troubleshooting (drives Kepner-Tregoe)
