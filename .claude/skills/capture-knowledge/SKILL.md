---
name: capture-knowledge
description: This skill should be used when the user asks to "capture knowledge", "save knowledge", "create article", "save what we learned", "fanga kunskap", "spara kunskap", "skapa artikel", or wants to save a conversation outcome as a reusable KCS knowledge article.
---

# Skill: Capture Knowledge

Capture session knowledge as a structured KCS article following the KCS v6 Solve Loop.

## Trigger

User wants to save knowledge from a session, conversation, or experience.

## Process

### 1. Load Article Author

Read the Article Author agent instructions to assume its role:
- `C:\Users\kalwinde\Documents\kcs-platform\agents\article-author\system-prompt.md`

### 2. Determine what to capture

If the user provided a description, use it. Otherwise, ask what knowledge they want to capture.

Key principle: **Capture knowledge in the moment** (KCS Technique 1.1). Context cannot be recreated after the fact.

### 3. Search before creating (KCS Technique 3.1)

Read `C:\Users\kalwinde\Documents\kcs-articles\index.json`.

Search for existing articles matching the topic by tags, title keywords, or domain.

- **Match found**: Show the existing article and ask if the user wants to improve it (add issue statements, update resolution) rather than create a duplicate
- **No match**: Proceed to create a new article

### 4. Gather article content

Capture using the requestor's own words (KCS Technique 1.2):

- **Issue**: The situation in the user's words - what they were trying to do or what wasn't working. Technical accuracy not required.
- **Environment**: Functional context - tools, platforms, configurations. Must be technically precise.
- **Resolution**: The answer or steps to resolve. Concise and actionable.
- **Cause**: Underlying source (optional, for complex issues only)

### 5. Structure the article (KCS Technique 2.1, 2.2)

Read the template: `C:\Users\kalwinde\Documents\kcs-platform\templates\article-template.md`

Fill the template:
- Use **complete thoughts, not complete sentences**
- Determine domain (health, economy, music, claude-code, personal)
- Read DDC mappings from `C:\Users\kalwinde\Documents\kcs-platform\taxonomy\kcs-domains.json` and classify
- Extract tags from the user's actual words and phrases
- Set confidence:
  - 0.2 = single observation, unverified
  - 0.4 = personal experience, verified once
  - 0.6 = multi-source or specialist-validated
  - 0.8 = multi-specialist consensus
- Set review_date to 90 days from today
- Generate file slug: lowercase, hyphenated, max 40 chars

### 6. Save

1. Read current `C:\Users\kalwinde\Documents\kcs-articles\index.json`
2. Get `nextId`, format as `KCS-XXXX` (zero-padded to 4 digits)
3. Write article to `C:\Users\kalwinde\Documents\kcs-articles\articles\{domain}\KCS-{ID}-{slug}.md`
4. Update index.json:
   - Add entry to `articles` array
   - Increment `nextId`
   - Update `stats.total`, `stats.byState.draft`, `stats.byDomain.{domain}`
   - Set `lastUpdated` to current ISO timestamp
5. Write updated index

### 7. Confirm

Report to the user:
- Article ID and title
- Domain and DDC classification
- Tags
- Confidence level
- File path
- Next review date

Remind: "If the issue is worth solving, it is worth saving." (KCS Technique 1.3)
