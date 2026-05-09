---
name: md-to-docx
description: Convert a markdown article (with YAML frontmatter) to Word (.docx) format. Use when the user asks to "convert to docx", "export to word", "skapa word", "konvertera till docx", "md to docx", or wants a .docx version of a markdown article.
allowed-tools: Read, Bash(node:*)
---

# MD to DOCX Converter

Converts markdown articles (with YAML frontmatter) to formatted Word
documents. Designed for KCS draft articles authored locally before
publishing to Confluence.

## Usage

```
/md-to-docx path="<absolute path to .md file>"
```

Path is **required** — there is no longer a central index of articles to
list interactively. Articles in production live in Confluence (ZS/AKE/ASTS),
not as local `.md` files.

Examples:
```
/md-to-docx path="C:\dev\kcs-platform\templates\article-template.md"
/md-to-docx path="C:\Users\Kalle.Windefalk\Documents\drafts\my-draft.md"
```

## Instructions

### Step 1: Determine the input file

Extract the `path` argument from the user's input.

If no path is provided: ask the user for the absolute path to the `.md`
file. Do **not** attempt to scan for articles — the local article store
no longer exists.

Validate that the file exists and has a `.md` extension.

### Step 2: Determine the output path

By default, the `.docx` file is saved next to the `.md` file with the
same name but `.docx` extension.

If the user specified a custom output path, use that instead.

### Step 3: Run the converter

Execute:
```bash
node "C:\dev\kcs-platform\.claude\skills\md-to-docx\create-docx.js" "<input.md>" "<output.docx>"
```

### Step 4: Report result

Tell the user:
- The article title (from frontmatter, if present)
- Where the `.docx` file was saved
- File size

If the conversion failed, show the error message and suggest checking
the markdown file format.

## Notes

- **Confluence pages are not local markdown.** To export a Confluence
  page as `.docx`, use Confluence's built-in export or fetch the page
  with `Get-ConfluencePage.ps1`, save the storage-format body, and
  convert separately. This skill is for local drafts only.
