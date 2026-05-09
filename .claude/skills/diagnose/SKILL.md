---
name: diagnose
description: This skill should be used when the user asks to "diagnose", "diagnos", "felsök", "troubleshoot", "find root cause", "K-T", "kepner-tregoe", "rational process", "okänd orsak", "varför händer X", or wants to apply Kepner-Tregoe Rational Process to a non-trivial problem with unknown cause.
---

# /diagnose

Drive the Kepner-Tregoe (K-T) Rational Process — Situation Appraisal +
Problem Analysis — for non-trivial troubleshooting where cause is unknown,
multiple factors are in play, or a config change is being proposed without
a confirmed cause.

This is the same methodology agents are supposed to apply when they hit a
diagnostic-eligible task per `OPERATIONS.md §3.7`. The skill makes it an
explicit, user-driven flow.

## Usage

```
/diagnose [problem description]
/diagnose                         # interactive — asks for the problem
```

## When NOT to use

K-T is **not** appropriate for:
- Trivial how-to questions (use `/kcs search` instead)
- Known errors with documented fix (use `/kcs search` or platform SOPs)
- Simple admin actions (create user, add group member, etc.)
- Problems where cause is already known and only the action choice remains

If the user invokes `/diagnose` for one of these, redirect — don't run K-T
ceremoniously on something that doesn't need it.

## Process

### Step 0: Load methodology

Read `C:\dev\kcs-platform\DIAGNOSTIC-FRAMEWORK.md` once at the start of
the session if not already loaded. Cite specific sections as the flow
progresses (e.g. "per DIAGNOSTIC-FRAMEWORK.md §Problem Analysis Step 2").

Never rely on training-data recollection of "generic troubleshooting" —
Crayon's framework supersedes it.

### Step 1: Trigger check

If the user's input is vague ("something is broken") or sounds like a
how-to, ask:

> "Är orsaken okänd, är det flera faktorer i spel, eller har samma
> symptom rapporterats med olika fixar förr? Om svaret är nej på alla,
> testa `/kcs search` först."

Only proceed if at least one trigger applies.

### Step 2: Situation Appraisal

Per framework §Phase 1. Walk the user through:

1. **List concerns** — "Vilka deviations / hot / problem ser vi?"
2. **Separate composite** — "Är det här ett problem eller flera bundlade?
   Om flera: namnge varje separat."
3. **Prioritize** — för varje separerad concern, gradera:
   - Seriousness (impact nu)
   - Urgency (hur akut)
   - Growth (blir det värre om vi väntar)
4. **Determine analysis type** per concern:
   - Behöver vi förstå **orsak**? → fortsätt till Problem Analysis
   - Behöver vi välja mellan **alternativ**? → Decision Analysis (out of
     scope för K-T-skill — markera och hantera separat)
   - Behöver vi **skydda en plan**? → Potential Problem Analysis (out of
     scope)

Output of Step 2: en prioriterad lista över concerns med vilken analys
varje kräver.

### Step 3: Problem Analysis (per concern that needs cause)

Per framework §Phase 2. Run for each concern flagged "needs cause":

#### 3a. State the problem

**Format:** *one object + one deviation*.

Bad: "Tickets är fel" (för bred)
Good: "Brand-flag missing on 7 user-records imported 2026-04-22"

Refuse to proceed if the statement bundles multiple deviations.

#### 3a.5. Search for prior diagnoses of the same symptom

Run `/kcs search` automatically against the problem statement to surface
existing articles that may already document the same deviation:

```powershell
pwsh -NoProfile -File C:\dev\Atlassian-platform\scripts\confluence\Search-KcsSpaces.ps1 `
    -Spaces @('ZS','AKE','ASTS') `
    -Terms @('<key noun from object>', '<key noun from deviation>')
```

Pick 2–4 keyword terms from the problem statement (the noun for the
object + the verb/adjective describing the deviation; skip dates and
counts). Show the user the search results before continuing.

- **High-relevance match** — present the article URL. Ask: *"Är detta
  samma diagnos? Om ja, hoppa till verifiering. Om symptomen är lika
  men kontexten skiljer, fortsätt med IS / IS NOT — vi kan länka eller
  förbättra artikeln efteråt."*
- **No match** — proceed to IS / IS NOT. The lack of a hit is itself
  data: a finding gap. Note the exact terms tried so the user can decide
  whether the eventual article needs better Issue-section keywords for
  next time (KCS Practice 4.1 — Reuse is Review).

Don't skip this step even when you "feel" you know the cause — that's
exactly the failure mode `/diagnose` exists to prevent.

#### 3b. Specify IS / IS NOT (4 dimensions)

Drive the user/agent through a table:

| Dimension | IS | IS NOT |
|-----------|----|----|
| **What** — object + defect | Vilket objekt har deviation? | Vad annars kunde haft det men har det inte? |
| **Where** — location of object & defect | Var observeras det? | Var skulle det också kunna vara, men är inte? |
| **When** — first seen / pattern | När först observerat? Pattern? | När kunde det ha synts men gjorde inte? |
| **Extent** — magnitude / count | Hur många / hur stor? | Hur många kunde varit drabbade men är inte? |

Be specific. "On all tickets" is rarely true; press for the IS NOT.

#### 3c. Distinctions

För varje dimension: vad **skiljer** IS från IS NOT?
*"What is unique about IS that doesn't apply to IS NOT?"*

#### 3d. Changes

För varje distinction: har något **ändrats** kring den som kan ha
introducerat deviation?
*"Vilken förändring i tid sammanfaller med när problemet började?"*

#### 3e. Possible causes

Generate candidates som *kan* förklara mönstret:
- Direkta orsaker som följer av Changes
- Hypoteser från Distinctions
- Vid behov: tidigare förekommande mönster (fråga `/kcs search` för relaterade artiklar)

#### 3f. Test causes against facts

För varje candidate cause:
*"Förklarar denna orsak ALLA IS-fakta OCH ALLA IS NOT-fakta?"*

En orsak som inte förklarar ett IS NOT är förkastad. Den mest
parsimoniska överlevande är most likely cause.

#### 3g. Verify

Per `OPERATIONS.md §1.2` ("Verify prod before refactor on latent bug
diagnosis"): testa kandidat-orsaken mot **live prod-state**. Operatorns
intuition är förstklassig data. Testa, mät, bekräfta — gissa inte.

### Step 4: Output structured findings

Presentera:

```
## Diagnosis Summary

**Problem statement:** [one object + one deviation]

**IS / IS NOT:**
| Dimension | IS | IS NOT |
| What  | ... | ... |
| Where | ... | ... |
| When  | ... | ... |
| Extent| ... | ... |

**Distinctions:** [...]
**Changes:** [...]

**Verified cause:** [the cause that survived testing against IS / IS NOT
+ live prod verification]

**Suggested resolution:** [concrete next step — could be Decision Analysis
(out of K-T-scope) for picking between fixes]
```

### Step 5: Capture if reusable

Ask the user:

> "Om samma symptom kommer tillbaka, är denna analys värd att fånga som
> en KCS-artikel?"

If yes:
- Format the diagnosis as Issue / Applies to / Resolution / Cause
  per `C:\dev\kcs-platform\templates\article-template.md`
- Hand off to `/kcs capture` with the structured payload (the IS-stuff
  becomes Issue + Applies to; verified cause becomes Cause; resolution
  becomes Resolution)
- Pick space per topic (`ZS` for Zendesk, `AKE` user-facing Atlassian,
  `ASTS` internal Atlassian)

If no: document the diagnosis in the relevant Jira issue's resolution
comment so the audit trail captures the reasoning.

## Notes

- **K-T is dialog, not monolog.** Drive question by question, don't dump
  the whole table at once. The discipline only works if each step is
  answered specifically.
- **Refuse to skip steps.** If the user pushes "skip to the answer",
  remind them this is precisely the failure mode K-T exists to prevent.
- **Reuse**: när cause är verified och resolution applicerad, stäng
  Jira-ärendet med `Set-KcsLinkedArticle.ps1` om en KCS-artikel skapades
  eller hittades.
