# KCS Style Guide

Writing and formatting rules for all knowledge article content. This guide governs **how** to write; see [CONTENT-STANDARD.md](CONTENT-STANDARD.md) for **what** to write (structure, lifecycle, states).

Reference: KCS v6 Practices Guide, Practice 5: Content Health — Content Standard

---

## 1. Purpose and Scope

This style guide defines the writing voice, formatting conventions, vocabulary, and visual content standards for all KCS knowledge articles.

**What this guide covers:**
- Writing principles and tone
- Formatting and typography rules
- Callout conventions
- Vocabulary and terminology standards
- Multi-language considerations
- Multimedia and screenshot standards
- Privacy and anonymity requirements

**What this guide does NOT cover (see CONTENT-STANDARD.md):**
- Article structure (Issue, Environment, Resolution, Cause)
- Article states and lifecycle transitions
- Governance and metadata definitions
- Content health metrics

---

## 2. Writing Principles

### Clarity
Write so anyone can understand without specialized knowledge. If domain-specific terms are necessary, define them on first use.

### Audience Awareness
Consider who will read the article. Adjust complexity and detail level to match the expected audience. Internal technical articles can assume more background than shared articles.

### Action-Oriented
Lead with what the reader should do. Resolution steps start with a verb. Avoid passive constructions when an active voice is clearer.

### Brevity
Complete thoughts, not complete sentences. Remove filler words and phrases. Every word must earn its place.

### Direct Relevance
Every sentence must serve the article's purpose. If a sentence does not help the reader understand the issue or resolve it, remove it.

### Significance
Include only information that matters for resolution. Background, history, and tangential details belong in linked resources, not in the article body.

### Accuracy
Environment and Resolution fields must be technically precise. Use exact product names, version numbers, and error messages.

### Simplicity
Use plain language. Avoid jargon unless the term is domain-specific and expected by the audience. When jargon is necessary, use it consistently.

### Present Tense
Describe current state, not historical narrative. Write "The application crashes when..." not "The application was crashing when..."

---

## 3. Formatting Guidelines

### Headings
- **H2** (`##`) for article sections: Issue, Environment, Resolution, Cause
- **H3** (`###`) for subsections within those fields when needed
- No H1 in article body — the article title serves as H1
- Use sentence case for headings: "Configure network settings" not "Configure Network Settings"

### Bold
Use bold for:
- UI elements: **Save**, **File > Export**, **Settings**
- Field names: **Issue**, **Environment**
- Button labels: **OK**, **Cancel**, **Apply**
- Important terms on first use in context

### Italic
Use italic for:
- Definitions: *findability* means how easily a user can locate the article
- Emphasis on a single word or phrase
- Introducing a new term before defining it

### Numbered Lists
Use numbered lists for:
- Procedural steps in Resolution (must be numbered)
- Any sequence where order matters

**Sub-steps:** When sub-items under a numbered step are **sequential instructions** (actions the reader must perform in order), use numbered sub-steps, not bullets. Bullets are only for non-sequential sub-items (alternatives, notes, conditions).

> **BAD:**
> ```
> 5. Add the public key to GitHub:
>    - Open **Settings > SSH and GPG keys > New SSH key**
>    - Paste the output of `cat ~/.ssh/id_ed25519.pub`
> ```
>
> **GOOD:**
> ```
> 5. Add the public key to GitHub:
>    1. Open **Settings > SSH and GPG keys > New SSH key**
>    2. Paste the output of `cat ~/.ssh/id_ed25519.pub`
> ```

### Bullet Lists
Use bullet lists for:
- Non-sequential items
- Environment details
- Lists of symptoms or conditions
- Alternative options

### Environment Field Ordering

Environment items must be listed on **separate lines**, ordered from **generic to specific** (broadest context first, narrowest last). This hierarchy mirrors the KCS principle that Environment should *distinguish* articles — hierarchical ordering makes comparison between articles faster.

Order: OS / platform → application → component → service / connection detail

> **BAD:** Windows 11 23H2, Git 2.43.0, OpenSSH 9.4
>
> **GOOD:**
> - Windows 11 23H2
> - Git 2.43.0
> - OpenSSH 9.4, ssh-agent
> - GitHub remote via SSH

Each item on its own line, moving from the broadest context (operating system) down to the most specific detail (service or connection).

### Code Formatting
- **Inline backticks** for commands, file paths, config values, error codes: `npm install`, `/etc/hosts`, `ERR_CONNECTION_REFUSED`
- **Code blocks** (triple backticks) for multi-line commands, configuration files, log output
- Specify the language for syntax highlighting when applicable:

```json
{
  "key": "value"
}
```

---

## 4. Callout Conventions

Use Markdown blockquotes with bold semantic prefixes to communicate severity and intent. This approach works in any Markdown renderer, wiki, or documentation system.

### Definitions

> **ERROR:** Critical failure conditions. Use when the described situation causes data loss, system failure, or complete inability to proceed.

> **WARNING:** Irreversible changes, security risks, or actions that may cause data loss. Use before destructive operations or steps that cannot be undone.

> **NOTE:** Relevant information between procedural steps. Use for context the reader needs at a specific point in a procedure.

> **INFO:** Tips, best practices, or general helpful information. Use for optional enhancements or background that improves understanding.

### Usage Rules

1. Place callouts **before** the step they relate to, not after
2. Use the minimum severity level that fits — do not use ERROR when WARNING suffices
3. Keep callout text to 1-2 sentences; if longer, the information belongs in the article body
4. Do not stack multiple callouts consecutively — integrate the information or restructure

### Examples

**Critical failure:**
> **ERROR:** Database migration failed. Do not restart the application — data corruption may occur. Contact the database administrator.

**Before a destructive step:**
> **WARNING:** This action permanently deletes all user data. Export a backup before proceeding.

**Between procedural steps:**
> **NOTE:** The service may take up to 60 seconds to restart. Wait for the status indicator to turn green before continuing.

**General guidance:**
> **INFO:** Keyboard shortcut `Ctrl+Shift+P` opens the command palette directly.

---

## 5. Article Types

KCS articles fall into two categories. Both use the same four content fields but differ in tone and emphasis.

### Issue/Resolution (Reactive)

Triggered by a problem encountered. The article documents what went wrong and how to fix it.

- **Issue** captures the problem in the requestor's words
- **Environment** specifies exact technical context
- **Resolution** provides the fix or workaround
- **Cause** (when known) explains why the problem occurred

### How-To (Proactive)

Step-by-step guidance for a common task. Written before a problem occurs to enable self-service.

- **Issue** frames the task as a question: "How do I configure X?"
- **Environment** specifies where the procedure applies
- **Resolution** provides numbered steps to accomplish the task
- **Cause** is typically omitted — there is no "problem" to explain

### Structural Differences

| Aspect | Issue/Resolution | How-To |
|--------|-----------------|--------|
| Trigger | Problem occurred | Task needs doing |
| Issue tone | Describes symptoms, errors | Frames as a question |
| Resolution style | Fix, workaround, or escalation | Step-by-step procedure |
| Cause field | Often included | Usually omitted |

See [CONTENT-STANDARD.md](CONTENT-STANDARD.md) for full article structure rules.

---

## 6. Vocabulary and Terminology

Consistent terminology improves findability and reduces confusion. Every article should use the same word for the same concept.

### Product Names

Use official product names exactly as published by the vendor. Do not abbreviate unless the abbreviation is the standard name.

- Write the full name on first use, abbreviation in parentheses: "Visual Studio Code (VS Code)"
- After first use, the abbreviation is acceptable
- Never invent abbreviations
- Respect trademark capitalization: "macOS" not "MacOS", "GitHub" not "Github"

### Version and Release Notation

| Type | Format | Example |
|------|--------|---------|
| Operating system | Full name + version | Windows 11 23H2, macOS Sonoma 14.2 |
| Browser | Name + major version | Chrome 120, Firefox 121 |
| Application | Name + version number | Node.js 20.10.0, Python 3.12 |
| Build/patch | Version + build when relevant | 22H2 Build 22621.2861 |

### Action Terminology

Use these standardized verbs consistently:

| Standard Term | Do NOT Use | Context |
|--------------|-----------|---------|
| **Click** | press, tap, hit, select | Mouse action on a button or link |
| **Right-click** | right-press, secondary click | Context menu access |
| **Select** | highlight, mark, pick, choose | Choosing an option, checkbox, or dropdown item |
| **Enter** | type, input, key in, write | Typing text into a field |
| **Log in / Log out** | sign in, sign out, login, logon | Authentication actions (two words as verb) |
| **Restart** | reboot, power cycle, bounce | Stopping and starting a service or device |
| **Open** | launch, start, run | Opening an application or file |
| **Navigate to** | go to, browse to | Moving to a URL or menu path |

### Vocabulary Maintenance

When a new product, feature, or action term appears frequently:
1. Propose a standard term in the article where it first appears
2. Use that term consistently in all subsequent articles
3. Review and align existing articles during the Evolve Loop

---

## 7. Multi-Language Considerations

### International English Guidelines

When writing in English for a potentially international audience:
- Use simple sentence structure with clear subject-verb-object order
- Active voice: "Click **Save**" not "The save button should be clicked"
- One idea per sentence
- Avoid phrasal verbs when a single word works: "remove" not "take out", "discover" not "find out"

### Avoid Idioms and Colloquialisms

Idioms do not translate and confuse non-native readers.

| Avoid | Write Instead |
|-------|--------------|
| "Out of the box" | "With default settings" |
| "Under the hood" | "Internally" or "In the background" |
| "Hit a snag" | "Encountered an error" |
| "Up and running" | "Running" or "Operational" |
| "At the end of the day" | (remove — it adds nothing) |

### Swedish/English Considerations

This platform produces articles in both Swedish and English:
- Reference UI elements in English (the language they appear in the product), with Swedish translation in parentheses where a common Swedish term exists
- Use ISO 8601 date format: **YYYY-MM-DD** (e.g., 2025-03-15) — standard in both Swedish and international contexts
- Currency: write "SEK" or "kr" after the amount, not before
- Decimal separator: comma in Swedish (1 234,56 kr), period in English ($1,234.56)

### Translation Readiness

Write articles that can be translated or understood by non-native readers:
- Keep sentences under 25 words
- No humor, sarcasm, or cultural references
- Use complete headings that describe the section content
- No text embedded in images — all text must be in the article body
- Avoid sentences that depend on word order for meaning (ambiguous modifier placement)

---

## 8. Links and References

### Linking Principles
- Link to external documentation rather than duplicating content
- Link to related KCS articles by their KCS ID: "See [KCS-042](../articles/...)"
- Update links when articles are merged or archived

### Link Text
- Use descriptive text: "See the [network configuration guide](link)"
- Never use "click here", "this link", "read more", or bare URLs as link text
- The link text should make sense out of context (screen readers read links in isolation)

### Cross-References
- Reference related articles when the same environment produces different issues
- Reference prerequisite articles when a procedure depends on prior setup
- Keep cross-references current — broken links reduce trust

---

## 9. Multimedia and Visual Content

### When to Use Multimedia

| Content Type | Recommended Format | Rationale |
|-------------|-------------------|-----------|
| UI navigation (menu paths, settings) | Screenshot | Faster to locate than text description |
| Complex multi-step procedures | Annotated screenshots or short video | Reduces ambiguity |
| Error messages and dialogs | Screenshot | Exact match helps identification |
| Command-line operations | Code block (text) | Copy-pasteable, searchable |
| Simple configuration changes | Text only | Faster to maintain, no visual needed |
| Architecture or data flow | Diagram | Relationships clearer than prose |

### Screenshot Standards

- **Capture area**: Only the relevant portion of the screen — not the full desktop
- **Resolution**: Use standard display scaling (100% or 125%). Avoid HiDPI captures unless the UI requires it
- **Annotations**:
  - Red rectangles or circles to highlight target areas
  - Numbered callouts matching procedural step numbers
  - Use a consistent line weight (2-3px)
  - Do not annotate more than 3 elements per screenshot
- **Privacy**: Blur or redact all personally identifiable information. Use sample data, not production data
- **Format**: PNG for screenshots with UI text, JPEG for photos or complex images
- **Naming**: `KCS-{ID}-step-{N}.png` or descriptive name matching the article slug

### Video Standards

- Maximum length: 2 minutes — break longer procedures into segments
- Text captions on screen for each step — no audio narration
- Step numbers visible on screen matching the article's numbered steps
- Record at standard resolution (1080p)
- Provide a text summary of the video content in the article body

### Accessibility

- **Alt text**: Required for all images. Describe what the image shows and why it matters
- **Text alternatives**: Key information in images must also appear in article text
- **Color contrast**: Annotations must be visible against both light and dark backgrounds (red on screenshots, use outlines not filled shapes)
- **Video captions**: Required. Time-stamped text captions for all video content

### Maintenance

- Verify screenshots match the current UI version at each reuse (Technique 4.1: Reuse is Review)
- Flag outdated multimedia during the Evolve Loop
- When updating screenshots, preserve annotation style consistency within the article
- Remove obsolete images from the repository — do not leave orphaned files

---

## 10. Privacy and Anonymity

All KCS articles capture reusable knowledge, not personal interactions. Strict anonymity protects individuals and the organization.

### Rules

1. **Never include personal names** — not of requestors, responders, managers, or customers
2. **Never include contact details** — no email addresses, phone numbers, employee IDs
3. **Never include session identifiers** — no ticket numbers, case IDs, chat transcripts
4. **Anonymize all examples** — use generic references: "the user", "the requestor", "the application"
5. **No customer-specific information** — company names, contract details, or proprietary configurations
6. **No credentials** — never include passwords, API keys, tokens, or connection strings, even as examples
7. **Use sample data** — never use production data in examples, screenshots, or code blocks
8. **Redact PII in screenshots** — blur names, email addresses, IDs, and any identifying information before including a screenshot
9. **No IP addresses or hostnames** — use `example.com`, `192.0.2.x` (RFC 5737), or `server-01` placeholders

### When in Doubt

If you are unsure whether content is personally identifiable or proprietary, **leave it out**. The article should be safe to share externally without review.

---

## 11. Quick Reference Guide

Before-and-after examples demonstrating key writing principles. Use these as benchmarks when creating or reviewing articles.

### Describe the Issue Using the Requestor's Own Words

> **BAD:** User cannot access the system after password change.

> **GOOD:** "I changed my password yesterday and now I get 'Access Denied' when I try to log in this morning."

Preserve the requestor's exact phrasing, including error messages. This improves findability — future requestors will search using similar words.

### Avoid Compound Statements

> **BAD:** The application crashes when opening large files and sometimes the autosave feature doesn't work which causes data loss.

> **GOOD:**
> - Application crashes when opening files larger than 50 MB
> - Autosave does not trigger for files opened from network drives
> - Unsaved changes are lost when the application crashes

Break compound statements into separate, searchable items. Each item describes one distinct behavior.

### Separate Issue from Environment

> **BAD:** Excel 2021 on Windows 11 crashes when opening CSV files with more than 100,000 rows.

> **GOOD:**
>
> **Issue:** Application crashes when opening large CSV files (100,000+ rows)
>
> **Environment:** Microsoft Excel 2021 (Build 16.0.14326), Windows 11 22H2

The issue describes the symptom. The environment describes the context. Separating them allows the same issue to match different environments.

### Use Exact Error Message Text

> **BAD:** User gets a connection error when trying to reach the server.

> **GOOD:** Error message: `ERR_CONNECTION_TIMED_OUT` when navigating to the application URL. Browser displays "This site can't be reached."

Exact error text enables keyword search. Vague descriptions like "connection error" match too many unrelated articles.

### Structure for Maximum Reuse

> **BAD:** To fix Johan's VPN issue on his Dell laptop, I reinstalled the Cisco client and it worked.

> **GOOD:**
>
> **Issue:** VPN connection fails after Windows update. Client displays "Connection attempt has failed."
>
> **Environment:** Cisco AnyConnect 4.10, Windows 11 22H2
>
> **Resolution:**
> 1. Uninstall Cisco AnyConnect from **Settings > Apps**
> 2. Restart the computer
> 3. Download the current version from the internal software portal
> 4. Install and connect

Generic issue descriptions and step-by-step resolutions maximize reuse. Personal names and vague fixes ("reinstalled and it worked") help no one.

### Streamline Content

> **BAD:** So basically what happened was that the user was trying to print a document and they noticed that the printer wasn't responding, and after checking various things it turned out that the print spooler service had stopped running for some reason.

> **GOOD:**
>
> **Issue:** Printer not responding. Print jobs stay in queue indefinitely.
>
> **Cause:** Print Spooler service stopped.
>
> **Resolution:**
> 1. Open **Services** (`services.msc`)
> 2. Locate **Print Spooler**
> 3. Click **Start**
> 4. Set Startup type to **Automatic**

Remove filler phrases ("so basically", "it turned out that"). Use present tense. State facts directly.

### Environment Information

> **BAD:** Running on a Mac with the latest browser.

> **GOOD:**
> - macOS Sonoma 14.2
> - Safari 17.2

Specify vendor, product, and version. "Latest" becomes outdated immediately. List each item on its own line, ordered generic to specific (see Section 3: Environment Field Ordering). Precise, hierarchical environment details distinguish similar articles and improve scannability.

### Resolution and Fixes

> **BAD:** If the problem persists, you might want to try clearing the cache, and if that doesn't work, then you could try reinstalling the application, but first you should make sure to back up your settings.

> **GOOD:**
> 1. Export settings: **File > Export Settings** (save the `.json` file)
> 2. Clear application cache: **Settings > Storage > Clear Cache**
> 3. Restart the application
> 4. If the issue persists, uninstall and reinstall the application
> 5. Import settings: **File > Import Settings** (select the saved `.json` file)
>
> > **NOTE:** Step 4 removes all local data. Ensure the settings export from step 1 completed successfully.

Clear numbered steps. Present tense. No conditionals mixed into instructions. Label workarounds explicitly. Place warnings before the relevant step.

---

## 12. Content Guidelines Summary

### Clarity and Uniformity
Use consistent terminology across all articles. The same concept must use the same term everywhere. If "restart" is the standard, never use "reboot" in one article and "power cycle" in another.

### Consistent Formatting
Apply the same formatting conventions across all articles:
- Same heading hierarchy
- Same list style for equivalent content
- Same code formatting for equivalent elements
- Same callout style for equivalent severity

Consistency reduces cognitive load. A reader who learns the format from one article can navigate all articles efficiently.

---

*This style guide is maintained as part of the KCS Evolve Loop. Updates follow the same reuse-is-review principle as article content — improve when gaps are found, not on a fixed schedule.*
