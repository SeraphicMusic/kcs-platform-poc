---
name: capture-knowledge
description: This skill should be used when the user asks to "capture knowledge", "save knowledge", "create article", "save what we learned", "fanga kunskap", "spara kunskap", "skapa artikel", or wants to save a conversation outcome as a reusable KCS knowledge article.
---

# Skill: Capture Knowledge

Capture session knowledge as a structured KCS article in Confluence.
Implements KCS v6 Solve Loop steps 1.1–2.2.

## Trigger

User wants to save knowledge from a session, conversation, or experience.

## Process

### 1. Load methodology

Read the Article Author agent for KCS Solve-Loop role guidance:
- `C:\dev\kcs-platform\agents\article-author\system-prompt.md`

### 2. Determine what to capture

If the user provided a description, use it. Otherwise, ask what knowledge they want to capture.

Key principle: **Capture knowledge in the moment** (KCS Technique 1.1). Context cannot be recreated after the fact.

### 3. Determine target space

Pick the Confluence KB space based on the topic:

| Space key | Audience | Topics |
|-----------|----------|--------|
| `ZS` | Zendesk users | Zendesk product, agents, brands, triggers, automations |
| `AKE` | Atlassian users | JSM portals, end-user how-tos, customer-facing Atlassian |
| `ASTS` | Atlassian internal team | Internal admin, schemes, Jira config, Confluence mgmt |

If unclear, ask the user.

### 4. Search before creating (KCS Technique 3.1)

Run the search script against the target space to surface duplicates:

```powershell
pwsh -NoProfile -File C:\dev\Atlassian-platform\scripts\confluence\Search-KcsSpaces.ps1 `
    -Spaces @('<SPACE>') `
    -Terms @('<keyword 1>', '<keyword 2>')
```

- **Match found:** show the existing page URL and ask if the user wants to improve it (add issue statements, update resolution) rather than create a duplicate
- **No match:** proceed to create a new draft

### 5. Gather article content

Capture using the requestor's own words (KCS Technique 1.2):

- **Issue** — the situation in the user's words. Technical accuracy not required.
- **Applies to** — functional context (products, platforms, configurations). Must be technically precise.
- **Resolution** — answer or steps. Concise and actionable. Sufficient to Solve.
- **Cause** — underlying source (optional, complex issues only)

Reference: `C:\dev\kcs-platform\templates\article-template.md`

### 6. Pick domain classification

Read `C:\dev\kcs-platform\taxonomy\kcs-domains.json` and classify the
article into one domain (`zendesk`, `atlassian-user-facing`, or
`atlassian-internal`). The Confluence space (ZS/AKE/ASTS) is the primary
classifier; the domain is a cross-cutting tag for finer reporting.

### 7. Format storage-format XHTML body

Build the body as Confluence storage-format XHTML:

```xhtml
<h2>Issue</h2>
<p>...</p>

<h2>Applies to</h2>
<ul>
<li>Product / platform statements (true before AND after resolution)</li>
</ul>

<h2>Resolution</h2>
<p>...</p>

<h2>Cause</h2>
<p>...</p>

<h2>Metadata</h2>
<ul>
<li><strong>Source case:</strong> CGIT-XXXXX (if applicable)</li>
<li><strong>Status:</strong> Draft</li>
<li><strong>Confidence:</strong> Initial / Validated / Multi-specialist</li>
</ul>
```

Rules: complete thoughts not complete sentences; use the requestor's actual phrasing in Issue.

### 8. Resolve parent page ID

The new page must be a child of the appropriate "Draft articles" parent.

| Space | Draft parent ID | Notes |
|-------|-----------------|-------|
| `ZS`  | `2011037697` | "Draft articles" parent in ZS |
| `ASTS`| `512753748`  | "Drafts - Atlassian Support Agents" parent in ASTS |
| `AKE` | use ASTS `512753748` | AKE has no draft hierarchy — it is the public space where reviewed content is published. Author the draft under ASTS Drafts; after review, **manually move or copy** the page to AKE. |

### 9. Create the draft in Confluence

Show the formatted XHTML to the user for review, then create. Note that
for an AKE-bound article, the draft is created in **ASTS** (not AKE
itself), so `-SpaceKey` is `ASTS` even when the final destination is AKE:

```powershell
# ZS-bound article
pwsh -NoProfile -File C:\dev\Atlassian-platform\scripts\confluence\New-KcsDraft.ps1 `
    -Title '<Title>' -BodyXhtml '<XHTML body>' -SpaceKey ZS -ParentId 2011037697

# ASTS-bound or AKE-bound article (both drafted under ASTS Drafts)
pwsh -NoProfile -File C:\dev\Atlassian-platform\scripts\confluence\New-KcsDraft.ps1 `
    -Title '<Title>' -BodyXhtml '<XHTML body>' -SpaceKey ASTS -ParentId 512753748
```

The script returns the new page ID, title, and URL.

For AKE-bound articles, also tell the user that after review the page
must be **manually moved or copied to AKE** (Confluence UI: Move page,
or Copy page to a different space).

### 10. Confirm

Report to the user:
- Page URL
- Title
- Space
- Page ID
- Reminder to validate (move to "Validated" parent and bump confidence) once the draft has been reviewed in production use

Reminder: "If the issue is worth solving, it is worth saving." (KCS Technique 1.3)

## Notes

- **No local article store.** Articles live in Confluence ZS/AKE/ASTS — there is no `c:\dev\kcs-articles\` index. Search via Search-KcsSpaces.ps1; capture via New-KcsDraft.ps1.
- **Reuse tracking** happens when a Jira issue is closed with `Set-KcsLinkedArticle.ps1` populating the "KCS linked article" custom field — not via local counters.
