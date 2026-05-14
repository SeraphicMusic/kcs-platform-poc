# KCS Philosophy - Knowledge-Centered Service v6

## The Core Insight

**Knowledge is created through the act of solving. Capturing it at the point of creation is the most efficient way to build a knowledge base.**

KCS is not about documenting after the fact. It's about making knowledge capture a natural part of problem-solving.

---

## The Four KCS Principles

### 1. Abundance

Knowledge is not scarce - it grows when shared. Every solved problem is an opportunity to help future situations. Treat knowledge as a plentiful resource and encourage sharing and reuse rather than hoarding.

### 2. Create Value

Knowledge efforts must directly benefit the organization and its users. Only capture knowledge that has value for future use. Not every answer deserves an article - focus on reusable patterns, solutions, and insights.

### 3. Demand Driven

Knowledge is created in response to actual needs that emerge from work, not through speculative documentation. Articles are born from real questions, ensuring the knowledge base contains what people actually need. This distinguishes KCS from proactive documentation methodologies like Diátaxis. KCS does not create "just in case" documentation — it creates "just in time" knowledge. For proactive, supply-driven documentation (tutorials, how-to guides, reference, explanations), see the [Diátaxis Platform](../diataxis-platform/CLAUDE.md).

### 4. Trust

Establish confidence in the knowledge system and in the contributors to it. Knowledge articles have confidence levels. Trust is earned through validation, reuse, and improvement - not through authority.

---

## The Ten Core Concepts

### 1. Transformation and Continuous Improvement

Organizations must embrace ongoing evolution based on experiences and patterns that emerge. The knowledge base is never "done" - it continuously improves through the Solve and Evolve loops.

### 2. Buy-In At All Levels

Success requires commitment from everyone interacting with the system, not just leadership. Every user is both a consumer and a potential contributor of knowledge.

### 3. Leadership is Required

Active guidance and support are essential for KCS implementation. The quality of the knowledge base reflects the quality of the process driving it.

### 4. Collective Experience

The system leverages combined insights from all contributors doing the work. No single specialist holds all the answers - the knowledge base captures the collective understanding across domains.

### 5. Collective Ownership

All participants share responsibility for knowledge quality and maintenance. An article is not "owned" by its original author - anyone who reuses it has the responsibility to improve it.

### 6. Seek to Understand Before Seeking to Solve

Thoroughly comprehend problems before attempting solutions. This means: search the knowledge base first, read existing articles, and only then solve if no adequate knowledge exists.

### 7. Sufficient to Solve

Knowledge should be detailed enough to enable resolution without being unnecessarily complex. Articles should be concise, actionable, and focused. Over-documentation wastes effort and reduces findability.

### 8. Knowledge Integration

Knowledge must be effectively incorporated into workflows and systems. KCS is not a separate activity - it's embedded in the natural flow of problem-solving.

### 9. Coaching for Success

Mentoring and guidance help apply KCS methodology effectively. The Knowledge Coach agent exists to ensure methodology compliance and guide proper capture, structure, and improvement.

### 10. Assess Value

Regularly measure the impact and usefulness of knowledge initiatives. The Evolve Loop provides metrics: content health scores, reuse rates, and quality trends.

---

## The Two Loops

### Solve Loop (Individual, Daily)

The Solve Loop operates during every interaction where knowledge is created or consumed.

```
CAPTURE --> STRUCTURE --> REUSE --> IMPROVE
   ^                                  |
   +----------------------------------+
```

| Phase | Purpose | Key Question |
|-------|---------|-------------|
| **Capture** | Record knowledge at the moment it's created | What did we learn? |
| **Structure** | Format for findability and reuse | Can someone else find and use this? |
| **Reuse** | Search before solving | Has this been solved before? |
| **Improve** | Update based on new context | Is the existing answer still correct? |

**Critical principle**: Search first, then solve. If an article exists, reuse and improve it rather than creating a duplicate.

---

### Evolve Loop (Systemic, Periodic)

The Evolve Loop assesses and improves the knowledge base as a whole.

```
CONTENT HEALTH --> PROCESS INTEGRATION --> PERFORMANCE
       ^                                       |
       +---------------------------------------+
```

| Phase | Purpose | Key Question |
|-------|---------|-------------|
| **Content Health** | Assess article quality, freshness, accuracy | Is the knowledge base healthy? |
| **Process Integration** | Measure how well KCS is embedded in workflows | Are we capturing and reusing consistently? |
| **Performance** | Track outcomes and trends | Is the knowledge base improving over time? |

---

## Confidence Model

Articles carry a confidence score (0.0 - 1.0) that reflects reliability:

| Score | Level | Meaning |
|-------|-------|---------|
| 0.0 - 0.3 | Low | Untested, single-source, speculative |
| 0.3 - 0.6 | Medium | Validated once, limited reuse |
| 0.6 - 0.8 | High | Multiple validations, proven in practice |
| 0.8 - 1.0 | Very High | Extensively tested, multi-source consensus |

**Confidence increases through:**
- Successful reuse
- Multi-specialist validation (e.g., Final Reviewer synthesis)
- External evidence references

**Confidence decreases through:**
- Contradicting new information
- Failed application
- Age without review

---

## Article Lifecycle

```
+-------+    review    +-----------+    proven    +-----------+
| draft | -----------> | validated | ----------> | published |
+-------+              +-----------+             +-----------+
    |                       |                         |
    |     duplicate         |       outdated          |  outdated
    +-------+---------------+--------+----------------+
            |                        |
            v                        v
      +-----------+           +-----------+
      |  (merged) |           |  archived |
      +-----------+           +-----------+
```

---

## Content Health Scoring

Each article receives a health score (0-100):

```
Health Score:
+-- Freshness (25 pts)
|   Days since last review vs review_date
|   100%: within review cycle
|   50%: 1 cycle overdue
|   0%: 2+ cycles overdue
|
+-- Accuracy (25 pts)
|   confidence * 25
|
+-- Usage (25 pts)
|   reuse_count relative to article age
|   High: >1 reuse/month = 25
|   Medium: 0.5-1 reuse/month = 15
|   Low: <0.5 reuse/month = 5
|
+-- Completeness (25 pts)
    All schema sections filled = 25
    Missing 1 section = 15
    Missing 2+ sections = 5
```

**Thresholds:**
- 75-100: Healthy - no action needed
- 50-74: Needs attention - schedule review
- 0-49: Critical - review or archive immediately

---

## Implementation Rules for Agents

### What Agents MUST Do

1. **Search before creating** - Always check for existing articles first (Core Concept #6)
2. **Classify with domain and tags** - Every article carries a domain and findable tags (Core Concept #8)
3. **Set confidence honestly** - Don't inflate confidence without evidence (Principle #4)
4. **Track reuse** - Increment reuseCount when an article is referenced (Core Concept #10)
5. **Maintain changelog** - Document every article modification (Core Concept #5)
6. **Keep articles sufficient to solve** - Concise and actionable, not over-documented (Core Concept #7)

### What Agents MUST NOT Do

1. **Create duplicates** - If an article exists, improve it (Core Concept #5)
2. **Skip classification** - Unclassified articles are unfindable (Core Concept #8)
3. **Archive without reason** - Always document why an article is archived
4. **Modify without versioning** - Every change increments version
5. **Ignore staleness** - Overdue reviews must be flagged (Core Concept #10)

---

## The Ultimate Test

A well-functioning KCS system should:
- Reduce time to solve repeat problems
- Increase confidence in solutions over time
- Grow organically from actual usage, not forced documentation
- Make knowledge findable within seconds
- Self-correct through the Improve and Evolve loops
