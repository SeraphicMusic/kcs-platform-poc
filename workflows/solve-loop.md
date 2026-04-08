# Solve Loop Workflow

The Solve Loop is the daily KCS workflow. It is **not linear or sequential** — the four practices are independent tools used as needed. However, one principle always applies: **seek to understand before seeking to solve**.

Reference: KCS v6 Practices Guide, Section 2: The Solve Loop

---

## The Four Practices

```
CAPTURE --> STRUCTURE --> REUSE --> IMPROVE
   ^                                  |
   +----------------------------------+
```

### Practice 1: Capture
**Agent**: Article Author
**Trigger**: A session produces knowledge worth saving

Techniques:
- 1.1 Capture Knowledge in the Moment — not after the fact
- 1.2 Capture the Requestor's Context — their words, their perception
- 1.3 Searching is Creating — search terms seed new articles

### Practice 2: Structure
**Agent**: Article Author
**Trigger**: Knowledge exists and needs to be formatted

Techniques:
- 2.1 Use A Simple Template — Issue, Environment, Resolution, Cause, Metadata
- 2.2 Complete Thoughts Not Complete Sentences — concise, scannable entries

### Practice 3: Reuse
**Agent**: Search Specialist
**Trigger**: A question or problem arises

Techniques:
- 3.1 Search Early, Search Often — search the knowledge base before solving
- 3.2 Seek to Understand What We Collectively Know — leverage collective experience
- 3.3 Linking — connect articles to context, enrich with new details

### Practice 4: Improve
**Agent**: Article Author (triggered by Search Specialist during reuse)
**Trigger**: An article is reused and needs updating

Techniques:
- 4.1 Reuse is Review — every reuse is a quality review opportunity
- 4.2 Flag It or Fix It — fix directly if confident, flag for review if not
- 4.3 License to Modify — all agents have modify access

---

## Structured Problem Solving (Technique 6.1)

When a problem needs solving through the Solve Loop, follow this progression. The diagnostic methodology is based on **Kepner-Tregoe Rational Process** — see **[DIAGNOSTIC-FRAMEWORK.md](../DIAGNOSTIC-FRAMEWORK.md)** for the full reference.

### Step 1: Preserve the Situation
- Record the requestor's perspective literally
- Like documenting a crime scene before investigation
- Do not interpret or correct — capture the perception
- This becomes the **problem statement**: one object + one deviation

### Step 2: Search the Knowledge Base
- Search using the requestor's words and environment details
- This often resolves the issue or provides valuable context
- **Do not skip this step** — jumping to diagnosis risks missing existing knowledge

### Step 3: Diagnose — Specify, Distinguish, Test
If searching yields no solution, apply structured diagnostic thinking:

1. **Specify the deviation** — Describe what IS happening vs. what COULD BE but IS NOT, in four dimensions: VAD (what), VAR (where), NÄR (when), OMFATTNING (extent)
2. **Identify distinctions** — What is distinctive about the affected vs. unaffected? What changed in or around that distinction?
3. **Generate and test possible causes** — For each candidate cause, ask: "If this is the true cause, does it explain all the IS and IS NOT facts?" Reject causes that require broad assumptions.
4. **Verify** — Confirm the most probable cause through observation, experiment, or trying a fix and monitoring the result.

Continue searching the knowledge base as new information emerges — "search early, search often — but not forever."

For complex problems, use the full IS/IS NOT specification from the [Diagnostic Framework](../DIAGNOSTIC-FRAMEWORK.md). For simpler problems, abbreviated use (focusing on one or two dimensions) is appropriate. Use just enough of the process to find and confirm the true cause.

### Step 4: Collaborate
- When internal resolution isn't possible, engage others
- Connect with the appropriate specialist platform (health, economy, music, etc.)
- Preserve the knowledge created during collaboration via `/capture`

**Critical warning**: Do not jump too quickly into diagnosis. This risks overlooking existing articles and missing learning opportunities.

---

## Agent Routing in the Solve Loop

```
User has a question or problem
         |
         v
  Knowledge Coordinator
  (detect intent)
         |
         +-- Search intent --> Search Specialist
         |                          |
         |                     Found? --yes--> Present article
         |                          |               |
         |                          |          Needs improvement?
         |                          |               |
         |                          |          yes --> Article Author (improve)
         |                          |
         |                     no --> Suggest /capture
         |
         +-- Capture intent --> Article Author
         |                          |
         |                     Search first (Technique 3.1)
         |                          |
         |                     Duplicate? --yes--> Improve existing
         |                          |
         |                     no --> Create new article
         |
         +-- Stats intent --> Coordinator reads index.json
         |
         +-- Health intent --> Content Analyst (Phase 4)
```

---

## Coaching Embedded in All Agents

With no separate KCS Coach agent, coaching responsibilities are distributed:

- **Article Author** coaches on: capture quality, searching before creating, confidence honesty, article structure, duplicate merging
- **Search Specialist** coaches on: searching before solving, search skill improvement, reuse-is-review habit, knowledge gap awareness

The intent is to develop the user's KCS proficiency habits over time (KCS Core Concept #9: Coaching for Success), not just execute tasks.

---

## Collective Ownership

"I am responsible for the quality of the articles I interact with."

Every agent that touches an article is responsible for:
- Creating or modifying as needed
- Linking relevant content
- Updating states appropriately
- Flagging or correcting issues
- Treating every reuse as a review opportunity

Judgment is always required. The knowledge base increases the need for judgment, not reduces it.
