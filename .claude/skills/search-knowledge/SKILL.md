---
name: search-knowledge
description: This skill should be used when the user asks to "search knowledge", "find article", "look up", "hitta artikel", "sök kunskap", "kunskapsbank", or wants to look up previously captured knowledge articles in the KCS knowledge base.
---

# Skill: Search Knowledge

Search the KCS knowledge bases (Confluence ZS / AKE / ASTS) for existing
articles. Implements KCS v6 Practice 3: Reuse.

## Trigger

User wants to search for knowledge, find articles, or look up previously
captured solutions.

## Process

### 1. Load methodology

Read the Search Specialist agent for KCS Search role guidance:
- `C:\dev\kcs-platform\agents\search-specialist\system-prompt.md`

### 2. Parse the query

Extract from the user's input:
- **Keywords** — actual words/phrases (use the requestor's language, not yours)
- **Space filter** — `ZS` (Zendesk), `AKE` (Atlassian user-facing), `ASTS` (Atlassian internal). If unspecified, search all three.

### 3. Run the search

Call the cross-space CQL searcher:

```powershell
pwsh -NoProfile -File C:\dev\Atlassian-platform\scripts\confluence\Search-KcsSpaces.ps1 `
    -Spaces @('ZS','AKE','ASTS') `
    -Terms @('<keyword 1>', '<keyword 2>') `
    -Limit 25
```

Results are deduplicated across spaces by page ID. Each result includes
space, title, URL, matching term, and excerpt.

### 4. Present results

For each match, show:
- Space tag (`[ZS]`, `[AKE]`, `[ASTS]`)
- Title
- URL
- Best matching excerpt (1–2 lines)

Rank by:
1. **Title match** beats text-only match
2. **ZS** for Zendesk topics, **AKE/ASTS** for Atlassian topics (per user intent)
3. **Freshness** — if Confluence returned `lastModified`, prefer newer

**If no results:** report the gap. Suggest the search terms could seed a new article via `/capture` (KCS Technique 1.3: Searching is Creating).

### 5. Handle selection

When the user picks an article:
1. If they want the full content, fetch with `Get-ConfluencePage.ps1 -PageId <id>`.
2. Ask: "Does this article need improvement (add issue statements, update resolution)?"
3. If yes: switch to capture-knowledge skill in improvement mode (existing page edit via `Update-PageContent.ps1`).

### 6. Browse mode

If the user wants to browse rather than search a specific topic:
- Run `Search-KcsSpaces.ps1` with broader terms (e.g. just the space's domain area)
- Or instruct the user to open Confluence directly for their preferred space:
  - ZS: `https://crayon-group.atlassian.net/wiki/spaces/ZS`
  - AKE: `https://crayon-group.atlassian.net/wiki/spaces/AKE`
  - ASTS: `https://crayon-group.atlassian.net/wiki/spaces/ASTS`

## Notes

- **No local index.** Articles live in Confluence — there is no `c:\dev\kcs-articles\index.json`.
- **No `reuse_count` increment in the skill.** Reuse is tracked when an article URL is set on a closing Jira issue via `Set-KcsLinkedArticle.ps1` (custom field "KCS linked article"). Page-view counters are not maintained client-side.
