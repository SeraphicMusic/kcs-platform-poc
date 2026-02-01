# KCS Content Standard

Central reference for content rules that all agents must follow. This document grows incrementally as Evolve Loop practices are added.

Reference: KCS v6 Practices Guide, Practice 5: Content Health

---

## Article Structure (Technique 5.1)

A well-defined, simple structure is a fundamental element of KCS.

### The Four Content Fields

| Field | Purpose | Required | Language |
|-------|---------|----------|---------|
| **Issue** | The problem in the requestor's words and phrases — their perspective and context | Yes | Requestor's language |
| **Environment** | Technical specifications — products, versions, platforms, recent changes | Yes | Technically precise |
| **Resolution** | The answer, steps, or fix to resolve the issue | Yes (can be WIP) | Technically precise |
| **Cause** | Underlying reason for the problem | No (skip for simple Q&A articles) | Technically precise |

### Structure Rules

1. **Capture reusable knowledge only** — not customer-specific or proprietary information (names, contact details, session IDs)
2. **Keep articles to one page or less** — link to related content rather than duplicating
3. **Use numbered steps** in Resolution when multi-step procedures are required
4. **Design good enough to start, then iterate** — do not over-engineer templates or metadata
5. **Findable and usable by the audience** — the people who will use the article should ideally participate in its creation and feedback
6. **Multimedia when appropriate** — visual content, screenshots, and diagrams overcome language barriers and improve comprehension

### Issue Field Rules
- Use the requestor's actual words and phrases
- Technical accuracy is NOT required — capture the perception
- When improving: **add** to issue statements, never rewrite or delete existing ones
- Multiple phrasings of the same problem improve findability

### Environment Field Rules
- Must be technically precise (unlike Issue)
- Statements must be true **before and after** the issue is resolved
- Refine to distinguish this article from similar ones
- Include: products, versions, platforms, configurations, recent changes

### Resolution Field Rules
- Concise and actionable — sufficient to solve (Core Concept #7)
- Use numbered steps for procedures
- Link to external documentation rather than duplicating
- Can be incomplete for Work-in-Progress articles (state: draft)

### Cause Field Rules
- Optional — not needed for simple Q&A articles
- Useful for complex issues where understanding the root cause prevents recurrence
- Consider adding a "Cause Test" — a validation procedure to confirm the cause applies

---

## Article States (Technique 5.2)

Article state is composed of three metadata dimensions: **confidence**, **audience**, and **governance**. Together they control an article's lifecycle, visibility, and modification rights.

Reference: KCS v6 Practices Guide, Technique 5.2: Article State

### Confidence States

Confidence indicates where an article is in its lifecycle — how certain we are about its structure and content quality.

| State | Meaning | Who can create | Searchable |
|-------|---------|---------------|------------|
| **Work in Progress** | Problem captured, no resolution yet. Promotes collaboration by showing the issue is known. Temporary — must evolve or be deleted. | Any agent | Yes (internal) |
| **Not Validated** | Complete article (has resolution) but lacks confidence — insufficient feedback or not yet content-standard compliant. Supports "capture everything" philosophy. | Any agent | Yes (internal) |
| **Validated** | Complete, reusable, confident. Resolution confirmed to work. Content standard compliant. | Licensed agents (Article Author, Search Specialist) | Yes (all audiences) |
| **Archived** | Logically removed from the active knowledge base. Not deleted — preserves links to past contexts. | Any agent | Only via explicit archive search |

### Confidence Transitions

```
Work in Progress
    |
    +-- Resolution found, low confidence --> Not Validated
    +-- Resolution found, confident --> Validated
    +-- No longer relevant --> Deleted

Not Validated
    |
    +-- Reuse confirms resolution + content standard compliance --> Validated
    +-- No longer relevant --> Archived

Validated
    |
    +-- Proven through reuse (high reuse count) --> Validated (confidence score increases)
    +-- Outdated or superseded --> Archived

Any state --> Archived (for removal without deletion)
```

**Key rules:**
- Do NOT systematically review Not Validated articles — let reuse drive lifecycle evolution (Technique 4.1: Reuse is Review)
- Work in Progress articles have value — they prevent duplicate work and show an issue is being investigated
- Archived articles are never deleted — they preserve links and history

### Audience (Visibility)

Controls which user groups can access an article. In this personal knowledge base, audience is simplified:

| Audience | Meaning | Use case |
|----------|---------|----------|
| **Internal** | Visible only within this KCS system | Default for all new articles |
| **Shared** | Could be shared externally (e.g., Google Drive sync) | Proven, high-confidence articles |

**Principle**: Share most of what we know as quickly as we can. Articles should default to internal but move to shared once validated. The goal is reducing redundant work — without visibility, that benefit disappears.

### Governance

Controls who can create and modify articles based on compliance requirements.

| Model | Who can modify | Use case |
|-------|---------------|----------|
| **Experience Based** | Any agent with KCS understanding | Default for all articles — open, collaborative |
| **Compliance Based** | Only designated agents | Reserved for regulatory, legal, or safety-critical content |

In this platform, all agents operate under **Experience Based** governance by default. The Content Analyst (when built) validates quality but does not gate modifications.

### Time Value Warning

Support knowledge value diminishes significantly after 30 days. If articles sit in Work in Progress or Not Validated for extended periods without evolving, they lose their value. The Evolve Loop should flag stale WIP articles.

### Mapping to Article Schema

The `state` field in article frontmatter maps to confidence states:

| Schema `state` | KCS Confidence State |
|----------------|---------------------|
| `draft` | Work in Progress |
| `not-validated` | Not Validated |
| `validated` | Validated |
| `published` | Validated + Shared audience |
| `archived` | Archived |

---

## Content Health Metrics

*(To be added — will define health scoring: freshness, accuracy, usage, completeness)*

---

## Governance

Reference: KCS v6 Practices Guide, Practice 5: Content Health — Governance

### Article Governance Models

Governance determines who can create and modify articles. The model is assigned per article based on content sensitivity.

| Model | Who Can Modify | Use Case | Review Requirement |
|-------|---------------|----------|-------------------|
| **Experience Based** | Any agent with KCS understanding | Default for all articles — open, collaborative | Reuse-driven (Technique 4.1) |
| **Compliance Based** | Only designated agents | Regulatory, legal, safety-critical, or policy content | Formal review before publication |

**Default**: All articles use Experience Based governance unless explicitly marked otherwise.

### Review Cadence

- **Reuse-driven review**: Every reuse is a review opportunity (Technique 4.1: Reuse is Review). No fixed schedule for Experience Based articles.
- **Evolve Loop review**: Monthly health assessment identifies stale, low-quality, or outdated articles via `/kcs health`.
- **Compliance review**: Compliance Based articles require review by a designated agent before any state transition to Validated or Published.

### Archival Criteria

An article should be archived when:
1. The product, version, or environment it describes is no longer in use
2. It has been superseded by a newer article (link the replacement in the archived article)
3. The information is confirmed inaccurate and cannot be corrected
4. It has not been reused in 12+ months and the content is no longer relevant

**Archive process**: Change state to `archived`. Do not delete — archived articles preserve links and history. Add a note in the Resolution field pointing to the replacement article if one exists.

### Merge Procedures

When duplicate articles are discovered (Technique 4.2: Flag It or Fix It):
1. Identify the **oldest** article — this becomes the merge target
2. Copy unique issue phrasings from the newer article into the oldest article's Issue field
3. Consolidate environment details (union of both)
4. Use the most complete and accurate Resolution
5. Preserve the oldest article's metadata, revision history, and links
6. Archive the newer article with a note: "Merged into KCS-{ID}"
7. Update `index.json` for both articles

### Content Standard Compliance

An article is content standard compliant when it meets all of the following:
- All four content fields are present (Cause may be "N/A" for simple Q&A articles)
- Issue uses the requestor's own words
- Environment is technically precise and true before and after resolution
- Resolution is actionable and sufficient to solve
- Formatting follows the [Style Guide](STYLE-GUIDE.md)
- No personally identifiable information or proprietary data
- Vocabulary follows standard terminology

---

## Metadata Definitions

Metadata provides the organizational perspective on each article. All metadata keys and enum values use English.

### Required Metadata Fields

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `id` | integer | Unique article identifier, auto-incremented | `42` |
| `title` | string | Descriptive article title | `"VPN connection fails after Windows update"` |
| `state` | enum | Lifecycle state (see Article States) | `"validated"` |
| `domain` | enum | Knowledge domain | `"claude-code"` |
| `ddc` | string | Dewey Decimal Classification code | `"004.678"` |
| `tags` | string[] | Findability keywords in the requestor's language | `["VPN", "anslutning", "Windows"]` |
| `confidence` | float | Confidence score 0.0–1.0 | `0.6` |
| `created` | ISO 8601 date | Article creation date | `"2025-03-15"` |
| `modified` | ISO 8601 date | Last modification date | `"2025-04-02"` |
| `review_date` | ISO 8601 date | Next scheduled review (90 days from creation by default) | `"2025-06-13"` |

### Optional Metadata Fields

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `cause` | string | Brief cause summary for index display | `"Print Spooler service stopped"` |
| `reuse_count` | integer | Number of times the article has been reused | `7` |
| `audience` | enum | Visibility level: `internal`, `shared` | `"internal"` |
| `governance` | enum | Governance model: `experience`, `compliance` | `"experience"` |
| `related` | integer[] | IDs of related articles | `[12, 35]` |
| `superseded_by` | integer | ID of the article that replaces this one (for archived articles) | `58` |
| `merged_into` | integer | ID of the article this was merged into | `23` |
| `language` | string | Article content language (BCP 47) | `"sv"` |

### Metadata Rules

1. **State transitions** follow the confidence lifecycle defined in Article States
2. **Confidence scores** are set based on evidence (see Article Author system prompt for scoring rubric)
3. **Tags** use the requestor's language — Swedish tags for Swedish articles, English for English articles
4. **Review dates** are automatically set to 90 days from creation; reset on each major update
5. **Reuse count** increments each time an article is presented as a search result and confirmed relevant
6. **Audience** defaults to `internal`; moves to `shared` only after reaching Validated state

---

## Cross-Reference to Diátaxis

KCS handles **reactive** knowledge — problems encountered and solved. For **proactive** documentation (tutorials, how-to guides, reference material, explanations), use the Diátaxis Platform at `../diataxis-platform/`.

KCS articles may reference Diátaxis documents using the `related_articles` field with `DX-{ID}` prefixed identifiers. Diátaxis documents may reference KCS articles using `related_kcs_articles` with `KCS-{ID}` identifiers.
