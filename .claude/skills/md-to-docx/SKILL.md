---
name: md-to-docx
description: Convert a KCS markdown article to Word (.docx) format. Use when the user asks to "convert to docx", "export to word", "skapa word", "konvertera till docx", "md to docx", or wants a .docx version of a markdown article.
allowed-tools: Read, Bash(node:*)
---

# MD to DOCX Converter

Converts KCS markdown articles (with YAML frontmatter) to formatted Word documents.

## Usage

```
/md-to-docx path="<path to .md file>"
```

Examples:
```
/md-to-docx path="C:\Users\kalwinde\Documents\kcs-articles\articles\claude-code\KCS-0001.md"
```

## Instructions

When this command is invoked, follow these steps:

### Step 1: Determine the input file

Extract the `path` argument from the user's input.

If no path is provided:
1. Read `C:\Users\kalwinde\Documents\kcs-articles\index.json`
2. List available articles with their IDs and titles
3. Ask the user which article they want to convert

Validate that the file exists and has a `.md` extension.

### Step 2: Determine the output path

By default, the `.docx` file is saved next to the `.md` file with the same name but `.docx` extension.

If the user specified a custom output path, use that instead.

### Step 3: Run the converter

Execute:
```bash
node "C:\Users\kalwinde\Documents\kcs-platform\.claude\skills\md-to-docx\create-docx.js" "<input.md>" "<output.docx>"
```

### Step 4: Report result

Tell the user:
- The article ID and title (from frontmatter)
- Where the `.docx` file was saved
- File size

If the conversion failed, show the error message and suggest checking the markdown file format.
