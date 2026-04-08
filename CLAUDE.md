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

KCS captures, structures, reuses, and improves knowledge across all domains: health, economy, music, Claude Code patterns, and personal learnings.

The platform follows the **KCS v6 methodology** with two loops:
- **Solve Loop** (daily work): Capture, Structure, Reuse, Improve
- **Evolve Loop** (periodic review): Content Health, Process Integration, Performance Assessment

Articles are written in **Swedish** when the knowledge is user-facing. Platform code, schema, and documentation are in **English**.

---

## Architecture: Platform vs Articles

This system follows a **platform/instance** architecture:

```
+-------------------------------------------------------------+
|  PLATFORM (kcs-platform/ - shared framework)                 |
|  Agents, workflows, templates, taxonomy, scripts             |
|  Reusable - contains no personal knowledge data              |
+------------------------------+------------------------------+
                               | uses
                               v
+-------------------------------------------------------------+
|  ARTICLES (kcs-articles/ - instance data)                    |
|  Knowledge articles organized by domain                      |
|  Personal knowledge base with index                          |
+-------------------------------------------------------------+
```

**Why separate?**
- Platform contains logic and structure, articles contain data
- Clear separation of "system" vs "user knowledge"
- Consistent with economy-coach-platform/household pattern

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
|   +-- content-analyst/         # Content health & quality
+-- workflows/
|   +-- solve-loop.md
|   +-- evolve-loop.md
|   +-- article-lifecycle.md
+-- templates/
|   +-- article-schema.json
|   +-- article-template.md
|   +-- health-report.md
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
| **Article Author** | Creates/formats articles, coaches on capture quality | Capture, Structure, Improve | Schema compliance, DDC classification |
| **Search Specialist** | Searches and ranks results, coaches on reuse habits | Reuse | Increments reuse count, prompts review |
| **Content Analyst** | Health scores, quality audits | Evolve | Assessment only, does not modify articles |

Coaching responsibilities (KCS Core Concept #9) are distributed across Article Author and Search Specialist rather than held by a separate Coach agent.

### Agent Files
- `agents/{agent-name}/system-prompt.md` - Core instructions
- `agents/{agent-name}/protocols/*.md` - Specific procedures
- `agents/{agent-name}/templates/*.md` - Output templates

---

## KCS Solve Loop

The daily workflow for knowledge management:

```
1. CAPTURE
   Session produces knowledge -> /capture -> draft article

2. STRUCTURE
   Draft -> schema validation -> DDC classification -> validated

3. REUSE
   Question -> search index -> present article -> increment reuseCount

4. IMPROVE
   Reuse + new info -> update article -> new version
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

| Type | Path |
|------|------|
| Platform | `C:\Users\kalwinde\Documents\kcs-platform\` |
| Articles | `C:\Users\kalwinde\Documents\kcs-articles\` |
| Index | `C:\Users\kalwinde\Documents\kcs-articles\index.json` |
| Health Reports | `C:\Users\kalwinde\Documents\kcs-articles\health-reports\` |
| Diátaxis Platform | `C:\Users\kalwinde\Documents\diataxis-platform\` |
| Diátaxis Documents | `C:\Users\kalwinde\Documents\diataxis-articles\` |

---

## Domains

Knowledge is organized by domain:

| Domain | Description | Article Path |
|--------|-------------|-------------|
| `health` | Health, medical, wellness | `articles/health/` |
| `economy` | Personal finance, budgeting | `articles/economy/` |
| `music` | Music production, analysis | `articles/music/` |
| `claude-code` | Claude Code patterns, workflows | `articles/claude-code/` |
| `personal` | Personal learnings, misc | `articles/personal/` |

---

## Commands

| Command | Description |
|---------|-------------|
| `/kcs` | Main KCS command (capture/search/health/browse) |
| `/capture` | Capture knowledge from current session |
| `/kunskapsbank` | Search the knowledge base |

---

## Language Policy

- **Platform code, schema, documentation**: English
- **Article content**: Swedish by default (user-facing knowledge), English when the domain is technical (e.g., claude-code)
- **Metadata keys and values**: English (domain names, state names, DDC codes)

---

## Getting Started

1. Read `PHILOSOPHY.md` to understand the KCS principles and core concepts
2. Use `/capture` to save knowledge from any session
3. Use `/kunskapsbank` to search existing articles
4. Use `/kcs health` to assess knowledge base quality
