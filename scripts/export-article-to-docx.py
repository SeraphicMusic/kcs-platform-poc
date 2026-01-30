"""Export a KCS article (Markdown) to a Word document (.docx).

Usage:
    python export-article-to-docx.py <input.md> <output.docx>

Handles KCS article structure: YAML frontmatter, headings, bold, italic,
inline code, code blocks, callout blockquotes, numbered/bullet lists, and tables.
"""

import sys
import re
import yaml
from pathlib import Path
from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn


def parse_frontmatter(text):
    """Extract YAML frontmatter and body from markdown text."""
    match = re.match(r'^---\s*\n(.*?)\n---\s*\n(.*)', text, re.DOTALL)
    if match:
        meta = yaml.safe_load(match.group(1))
        body = match.group(2)
        return meta, body
    return {}, text


def add_metadata_table(doc, meta):
    """Add a formatted metadata table at the top of the document."""
    fields = [
        ("ID", meta.get("id", "")),
        ("State", meta.get("state", "")),
        ("Domain", meta.get("domain", "")),
        ("DDC", f'{meta.get("ddc_code", "")} — {meta.get("ddc_label", "")}'),
        ("Confidence", str(meta.get("confidence", ""))),
        ("Tags", ", ".join(meta.get("tags", []))),
        ("Created", meta.get("created", "")),
        ("Modified", meta.get("modified", "")),
        ("Review Date", meta.get("review_date", "")),
    ]

    table = doc.add_table(rows=len(fields), cols=2)
    table.style = "Light Grid Accent 1"

    for i, (label, value) in enumerate(fields):
        cell_label = table.cell(i, 0)
        cell_value = table.cell(i, 1)
        run = cell_label.paragraphs[0].add_run(label)
        run.bold = True
        run.font.size = Pt(9)
        val_run = cell_value.paragraphs[0].add_run(str(value))
        val_run.font.size = Pt(9)

    doc.add_paragraph()  # spacer


CALLOUT_COLORS = {
    "ERROR": RGBColor(0xCC, 0x00, 0x00),
    "WARNING": RGBColor(0xCC, 0x7A, 0x00),
    "NOTE": RGBColor(0x00, 0x5A, 0x9E),
    "INFO": RGBColor(0x2E, 0x7D, 0x32),
}


def add_inline_formatting(paragraph, text):
    """Parse inline markdown (bold, italic, inline code) and add runs."""
    # Pattern matches: `code`, **bold**, *italic*, or plain text
    pattern = re.compile(r'(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)')
    pos = 0
    for m in pattern.finditer(text):
        # Add plain text before match
        if m.start() > pos:
            paragraph.add_run(text[pos:m.start()])

        if m.group(1):  # inline code
            run = paragraph.add_run(m.group(1)[1:-1])
            run.font.name = "Consolas"
            run.font.size = Pt(9)
            run.font.color.rgb = RGBColor(0x44, 0x44, 0x44)
        elif m.group(2):  # bold
            run = paragraph.add_run(m.group(2)[2:-2])
            run.bold = True
        elif m.group(3):  # italic
            run = paragraph.add_run(m.group(3)[1:-1])
            run.italic = True

        pos = m.end()

    # Remaining plain text
    if pos < len(text):
        paragraph.add_run(text[pos:])


def add_callout(doc, prefix, text):
    """Add a styled callout paragraph."""
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.3)
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(4)

    color = CALLOUT_COLORS.get(prefix, RGBColor(0x33, 0x33, 0x33))
    run = p.add_run(f"{prefix}: ")
    run.bold = True
    run.font.color.rgb = color
    run.font.size = Pt(10)

    add_inline_formatting(p, text.strip())
    return p


def add_table(doc, lines):
    """Parse a markdown table and add it to the document."""
    rows = []
    for line in lines:
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        rows.append(cells)

    # Skip separator row (row index 1)
    if len(rows) < 2:
        return
    header = rows[0]
    data = [r for i, r in enumerate(rows) if i > 1 or (i == 1 and not re.match(r'^[\s\-:|]+$', lines[1]))]
    # Filter separator
    data = [r for r in rows[1:] if not all(re.match(r'^[\s\-:|]+$', c) for c in r)]

    if not data:
        return

    num_cols = len(header)
    table = doc.add_table(rows=1 + len(data), cols=num_cols)
    table.style = "Light Grid Accent 1"

    for j, h in enumerate(header):
        run = table.cell(0, j).paragraphs[0].add_run(h)
        run.bold = True
        run.font.size = Pt(9)

    for i, row in enumerate(data):
        for j, cell_text in enumerate(row):
            if j < num_cols:
                cell = table.cell(i + 1, j)
                add_inline_formatting(cell.paragraphs[0], cell_text)
                for run in cell.paragraphs[0].runs:
                    run.font.size = Pt(9)


def convert(md_path, docx_path):
    text = Path(md_path).read_text(encoding="utf-8")
    meta, body = parse_frontmatter(text)

    doc = Document()

    # Set default font
    style = doc.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(10)

    # Title
    title = meta.get("title", Path(md_path).stem)
    heading = doc.add_heading(title, level=0)
    heading.alignment = WD_ALIGN_PARAGRAPH.LEFT

    # Metadata table
    if meta:
        add_metadata_table(doc, meta)

    # Process body line by line
    lines = body.split("\n")
    i = 0
    in_code_block = False
    code_lines = []

    while i < len(lines):
        line = lines[i]

        # Code block toggle
        if line.strip().startswith("```"):
            if in_code_block:
                # End code block
                p = doc.add_paragraph()
                p.paragraph_format.left_indent = Inches(0.3)
                p.paragraph_format.space_before = Pt(2)
                p.paragraph_format.space_after = Pt(2)
                run = p.add_run("\n".join(code_lines))
                run.font.name = "Consolas"
                run.font.size = Pt(9)
                run.font.color.rgb = RGBColor(0x33, 0x33, 0x33)
                code_lines = []
                in_code_block = False
            else:
                in_code_block = True
            i += 1
            continue

        if in_code_block:
            code_lines.append(line)
            i += 1
            continue

        # Blank line
        if not line.strip():
            i += 1
            continue

        # Heading
        heading_match = re.match(r'^(#{1,4})\s+(.*)', line)
        if heading_match:
            level = len(heading_match.group(1))
            doc.add_heading(heading_match.group(2), level=min(level, 4))
            i += 1
            continue

        # Table detection
        if "|" in line and i + 1 < len(lines) and re.match(r'^[\s|:\-]+$', lines[i + 1]):
            table_lines = []
            while i < len(lines) and "|" in lines[i]:
                table_lines.append(lines[i])
                i += 1
            add_table(doc, table_lines)
            continue

        # Callout blockquote: > **PREFIX:** text
        callout_match = re.match(r'^>\s*\*\*(ERROR|WARNING|NOTE|INFO):\*\*\s*(.*)', line)
        if callout_match:
            prefix = callout_match.group(1)
            callout_text = callout_match.group(2)
            add_callout(doc, prefix, callout_text)
            i += 1
            continue

        # Regular blockquote (non-callout)
        if line.strip().startswith(">"):
            text = line.strip().lstrip(">").strip()
            if text:
                p = doc.add_paragraph()
                p.paragraph_format.left_indent = Inches(0.3)
                add_inline_formatting(p, text)
            i += 1
            continue

        # Numbered list
        num_match = re.match(r'^(\d+)\.\s+(.*)', line)
        if num_match:
            p = doc.add_paragraph(style="List Number")
            add_inline_formatting(p, num_match.group(2))
            i += 1
            continue

        # Bullet list
        bullet_match = re.match(r'^[-*]\s+(.*)', line)
        if bullet_match:
            p = doc.add_paragraph(style="List Bullet")
            add_inline_formatting(p, bullet_match.group(1))
            i += 1
            continue

        # Indented bullet (sub-item)
        sub_bullet_match = re.match(r'^\s+[-*]\s+(.*)', line)
        if sub_bullet_match:
            p = doc.add_paragraph(style="List Bullet 2")
            add_inline_formatting(p, sub_bullet_match.group(1))
            i += 1
            continue

        # Regular paragraph
        p = doc.add_paragraph()
        add_inline_formatting(p, line)
        i += 1

    doc.save(docx_path)
    print(f"Exported: {docx_path}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python export-article-to-docx.py <input.md> <output.docx>")
        sys.exit(1)
    convert(sys.argv[1], sys.argv[2])
