---
name: kcs
description: KCS knowledge management hub. Routes to capture, search, browse, health, and stats sub-commands. Use "/kcs" for interactive mode or "/kcs capture|search|browse|health|stats" for direct access.
---

# /kcs

Main entry point for KCS knowledge management.

## Usage

```
/kcs                               # Interactive - asks what you need
/kcs capture [description]         # Capture knowledge as an article
/kcs search [query]                # Search the knowledge base
/kcs browse [domain]               # Browse articles by domain
/kcs health                        # Assess knowledge base health (Phase 4)
/kcs stats                         # Show knowledge base statistics
```

## Instructions

$ARGUMENTS contains the sub-command and optional parameters.

### Step 1: Parse sub-command

Extract the first word from $ARGUMENTS:

**capture** → Route to capture-knowledge skill
- Pass remaining arguments as the description
- Read: `C:\Users\kalwinde\Documents\kcs-platform\agents\article-author\system-prompt.md`

**search** → Route to search-knowledge skill
- Pass remaining arguments as the query
- Read: `C:\Users\kalwinde\Documents\kcs-platform\agents\search-specialist\system-prompt.md`

**browse** → Route to search-knowledge skill in browse mode
- Pass remaining arguments as domain filter
- Read: `C:\Users\kalwinde\Documents\kcs-platform\agents\search-specialist\system-prompt.md`

**health** → Route to content health assessment (Phase 4)
- Read: `C:\Users\kalwinde\Documents\kcs-platform\agents\content-analyst\system-prompt.md`
- If the Content Analyst agent does not exist yet, inform the user this feature is coming in Phase 4.

**stats** → Show knowledge base statistics directly
- Read `C:\Users\kalwinde\Documents\kcs-articles\index.json`
- Display:
  - Total articles
  - By state: draft | validated | published | archived
  - By domain: health | economy | music | claude-code | personal
  - Last updated

**No arguments or unclear** → Interactive mode
- Read the Knowledge Coordinator: `C:\Users\kalwinde\Documents\kcs-platform\agents\knowledge-coordinator\system-prompt.md`
- Ask: "What do you need? **Search** for existing knowledge, **capture** new knowledge, **browse** the knowledge base, or check **health**?"
- Default bias: search first (KCS Technique 3.1)
