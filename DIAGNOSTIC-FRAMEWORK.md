# Diagnostic Framework — Kepner-Tregoe Rational Process

This framework provides the structured diagnostic methodology underlying the KCS Solve Loop. It is based on **Kepner-Tregoe (K-T) Rational Process** as described in *The New Rational Manager* (Kepner & Tregoe, 1997).

KCS Technique 6.1 (Structured Problem Solving) and Core Concept #6 (Seek to Understand Before Seeking to Solve) are grounded in this methodology.

---

## When to Use This Framework

Use this framework whenever:
- A problem has **unknown cause** — something deviates from expected performance and you don't know why
- Multiple possible causes exist and you need to **systematically exclude** rather than guess
- A situation is **confusing or composite** — several overlapping concerns need to be separated before any can be solved

The framework is **not** needed when:
- Cause is already known and only a decision about action remains
- The problem is simple enough that a quick search of the knowledge base resolves it

---

## Phase 1: Situation Appraisal — Sort Before You Solve

Before diagnosing, assess what you're dealing with. A composite situation treated as a single problem will resist resolution.

### Activities

1. **List concerns** — What threats, deviations, or opportunities require action?
2. **Separate and clarify** — Is this one concern or several bundled together? Ask:
   - Are we talking about one thing or several things?
   - Do we agree on what the problem actually is?
   - What do we see, hear, or observe that tells us something is wrong?
3. **Prioritize** — For each separated concern, assess:
   - **Seriousness**: How great is the current impact?
   - **Urgency**: How pressing is the need to act?
   - **Growth**: Will this get worse if left unaddressed?
4. **Determine analysis needed** — Does this concern need:
   - An explanation of cause? → Problem Analysis (below)
   - A choice between actions? → Decision making (out of scope here)
   - Protection of a plan? → Preventive thinking (out of scope here)

### Key Principle

> "Today's complaint is often the last visible effect in a long chain of cause-and-effect events." — Kepner & Tregoe

Resist the urge to act on the first complaint. Separate, clarify, and prioritize first.

---

## Phase 2: Problem Analysis — Find the True Cause

Problem Analysis is used when **expected performance is not being achieved and the cause is unknown**. It provides a systematic method to move from observed effect to verified cause.

### Structure of a Problem

```
Performance SHOULD   ─────────────────────────────
                              \
                               ↘  Change occurs
                                \
Performance ACTUAL   ───────────────────────────────
```

A deviation exists between SHOULD and ACTUAL. Something changed (or was never right). The goal is to find that specific change or condition.

### The Process

#### Step 1: State the Problem

Name the problem precisely: **one object + one deviation**.

- Bad: "Oil on the floor" (known cause — the filter leaks)
- Good: "Number One Filter leaking oil" (cause unknown)

Don't bundle multiple deviations. Each gets its own analysis.

#### Step 2: Specify — IS and IS NOT

Describe the problem in four dimensions, then identify the **closest logical comparison** (what could be affected but is not):

| Dimension | IS (the deviation) | COULD BE but IS NOT |
|-----------|-------------------|---------------------|
| **VAD** — Vilket objekt? Vilken avvikelse? | What specifically has the problem? What is the specific deviation? | What similar object could have it but doesn't? |
| **VAR** — Var geografiskt? Var på objektet? | Where is it observed? Where on the object? | Where could it be but isn't? |
| **NÄR** — Första gången? Mönster? I livscykeln? | When first observed? Any pattern? When in the object's lifecycle? | When could it have appeared but didn't? |
| **OMFATTNING** — Hur många? Hur stort? Trend? | How many objects? How large is each deviation? Trend? | How many could be affected but aren't? What size could it be but isn't? |

The IS NOT data provides the **basis of comparison** that makes analysis possible. Without it, you're guessing.

#### Step 3: Identify Distinctions and Changes

For each IS/IS NOT pair, ask:

1. **"What is distinctive about [IS] compared with [IS NOT]?"** — What stands out about the affected vs. unaffected?
2. **"What changed in, on, around, or about this distinction?"** — Has something changed recently in that distinctive area?

Distinctions narrow the search space. Changes within distinctions point toward cause.

#### Step 4: Generate Possible Causes

From distinctions and changes, generate hypotheses. For each:
- State **what** caused the deviation and **how** it produced the effect
- Don't just name a component — explain the mechanism

Also draw on knowledge and experience, but channel it through the specification rather than leaping to conclusions.

#### Step 5: Test Against the Specification

For each possible cause, ask:

> "**If** this is the true cause, **then** how does it explain each IS and IS NOT in every dimension?"

- The true cause must explain **all** the facts without requiring broad assumptions
- A cause that requires many assumptions to fit is less probable
- Compare causes: fewest assumptions + simplest explanation = most probable

#### Step 6: Verify

Confirm the most probable cause through one of:

- **Observe** — Can you see the cause in action?
- **Experiment** — Can you reproduce the effect by introducing the suspected cause?
- **Try a fix and monitor** — Does reversing the suspected change eliminate the problem?
- **Verify assumptions** — When direct confirmation is impossible, validate each assumption independently

### Common Failure Modes

- **Jumping to cause** — Acting on the first plausible idea without specifying or testing. K-T calls this "problem-solving roulette."
- **Vague problem statement** — "Low productivity" bundles multiple deviations. Break them apart.
- **Skipping IS NOT** — Without comparison data, you have no basis for analysis.
- **Assumption creep** — Treating assumptions as facts during testing. Keep them labeled as assumptions.
- **Ignoring distinctions** — A distinction may seem unimportant until you discover it also represents a change.

---

## Abbreviated Use

Not every problem needs the full process. K-T explicitly supports abbreviated use:

- If a possible cause **leaps to mind** during specification and can be **quickly confirmed**, that's enough
- If one dimension (e.g., WHEN) clearly points to a change, **focus there**
- Experienced practitioners internalize the questions and use fragments naturally

The key: **use just enough of the process to find and confirm the true cause**. Full documentation is for complex, high-stakes problems. Quick mental use of IS/IS NOT is for daily work.

---

## Integration with KCS Solve Loop

| KCS Phase | Diagnostic Role |
|-----------|----------------|
| **Capture** | Preserve the situation — record the requestor's words (K-T: "State the Problem") |
| **Structure** | Specify the deviation in four dimensions; document IS/IS NOT if relevant |
| **Reuse** | Search is part of the diagnostic process — known articles may explain the deviation |
| **Improve** | Confirmed root causes and their resolutions enrich existing articles |

The diagnostic framework reinforces Core Concept #6: seek to understand before seeking to solve. It provides the **how** — not just "search first" but a structured method for questioning, specifying, and excluding until the true cause emerges.

---

## Reference

Kepner, C. H. & Tregoe, B. B. (1997). *The New Rational Manager: An Updated Edition for a New World*. Princeton, NJ: Kepner-Tregoe, Inc.
