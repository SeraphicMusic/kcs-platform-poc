---
name: search-knowledge
description: This skill should be used when the user asks to "search knowledge", "find article", "look up", "hitta artikel", "sök kunskap", "kunskapsbank", or wants to look up previously captured knowledge articles in the KCS knowledge base.
---

# Skill: Search Knowledge

Search the KCS knowledge base for existing articles. Implements KCS v6 Practice 3: Reuse.

## Trigger

User wants to search for knowledge, find articles, or look up previously captured solutions.

## Process

### 1. Load Search Specialist

Read the Search Specialist agent instructions to assume its role:
- `C:\Users\kalwinde\Documents\kcs-platform\agents\search-specialist\system-prompt.md`

### 2. Parse the query

Extract from the user's input:
- **Keywords**: Actual words and phrases
- **Domain filter**: health, economy, music, claude-code, personal (if specified)
- **State filter**: draft, validated, published (if specified)

### 3. Search the index

Read `C:\Users\kalwinde\Documents\kcs-articles\index.json`

Search in priority order (KCS Technique 6.3):
1. Tag matches (requestor's language)
2. Title matches
3. Domain filter
4. DDC code neighborhood

If index has matches, read the full article files and check:
- **Issue section first** (highest priority - this is how users describe problems)
- **Environment section second** (distinguishes similar issues)
- **Resolution section last** (users typically don't know the answer when searching)

### 4. Present results

For each match, show:
- Article ID and title
- Domain | DDC label
- State | Confidence
- Reuse count
- Brief excerpt from the best matching section

Rank by: field match priority > confidence > reuse count > freshness.

**If no results**: Report the gap. Suggest the search terms could seed a new article via `/capture` (Technique 1.3: Searching is Creating).

### 5. Handle selection

When the user picks an article:
1. Display the full article content
2. Update `index.json`: increment `reuse_count` for this article, set `lastUpdated`
3. Ask: "Does this article need improvement? You can add issue statements or update the resolution."
4. If yes: switch to capture-knowledge skill in improvement mode, or update inline

### 6. Browse mode

If the user wants to browse rather than search:
- List articles filtered by domain, state, or DDC code
- Show summary table: ID | Title | Domain | Confidence | Reuse Count
- Allow sorting by any column
