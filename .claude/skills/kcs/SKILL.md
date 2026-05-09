---
name: kcs
description: KCS knowledge management hub. Routes to capture, search, and browse sub-commands. Use "/kcs" for interactive mode or "/kcs capture|search|browse" for direct access.
---

# /kcs

Main entry point for KCS knowledge management. Articles live in Confluence
spaces ZS (Zendesk), AKE (Atlassian user-facing), ASTS (Atlassian internal).

## Usage

```
/kcs                               # Interactive — asks what you need
/kcs capture [description]         # Capture knowledge as a Confluence draft
/kcs search [query]                # Search ZS+AKE+ASTS for existing articles
/kcs browse [space]                # Browse a space directly
```

## Instructions

`$ARGUMENTS` contains the sub-command and optional parameters.

### Step 1: Parse sub-command

Extract the first word from `$ARGUMENTS`:

**capture** → Route to `capture-knowledge` skill
- Pass remaining arguments as the description
- Reference: `C:\dev\kcs-platform\agents\article-author\system-prompt.md`

**search** → Route to `search-knowledge` skill
- Pass remaining arguments as the query terms
- Reference: `C:\dev\kcs-platform\agents\search-specialist\system-prompt.md`

**browse** → Route to `search-knowledge` skill in browse mode
- Pass remaining arguments as the space filter (`ZS`, `AKE`, or `ASTS`)
- If no space specified, ask which space the user wants to browse
- Reference: `C:\dev\kcs-platform\agents\search-specialist\system-prompt.md`

**No arguments or unclear** → Interactive mode
- Read the Knowledge Coordinator: `C:\dev\kcs-platform\agents\knowledge-coordinator\system-prompt.md`
- Ask: "What do you need? **Search** for existing knowledge, **capture** new knowledge, or **browse** a space?"
- Default bias: search first (KCS Technique 3.1)

## Removed sub-commands

- **`/kcs stats`** — relied on a local JSON index that no longer exists. Use Confluence directly for KB statistics, or build a Confluence-API-backed `Report-KcsMetrics.ps1` (see `agent-audit-report-2026-05-09.md` recommendation).
- **`/kcs health`** — Phase 4 design that was never implemented. Article health (freshness, decay, reuse_count) belongs to a future automation (see `kcs-platform/AGENT-TEAM-REVIEW-2026-05-08.md` §1 evolve-loop discussion).
