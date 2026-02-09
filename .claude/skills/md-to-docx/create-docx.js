#!/usr/bin/env node

/**
 * KCS Article Markdown to Word (.docx) Converter
 *
 * Converts a KCS markdown article with YAML frontmatter into a formatted
 * Word document, preserving metadata, headings, inline formatting,
 * code blocks, lists, tables, and callout blockquotes.
 *
 * Usage:
 *   node create-docx.js <input.md> [output.docx]
 *
 * If output path is omitted, saves .docx next to the .md file.
 */

const {
  Document,
  Packer,
  Paragraph,
  Table,
  TableRow,
  TableCell,
  TextRun,
  HeadingLevel,
  WidthType,
  AlignmentType,
  convertInchesToTwip,
  ShadingType,
} = require('docx');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

// --- CLI args ---
const args = process.argv.slice(2);
if (args.length < 1) {
  console.error('Usage: node create-docx.js <input.md> [output.docx]');
  process.exit(1);
}

const inputPath = args[0];
const outputPath = args[1] || inputPath.replace(/\.md$/i, '.docx');

// --- Read markdown ---
let mdText;
try {
  mdText = fs.readFileSync(inputPath, 'utf-8');
} catch (err) {
  console.error(`Could not read file: ${err.message}`);
  process.exit(1);
}

// --- Parse frontmatter ---
function parseFrontmatter(text) {
  const match = text.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)/);
  if (match) {
    try {
      const meta = yaml.load(match[1]);
      return { meta: meta || {}, body: match[2] };
    } catch {
      return { meta: {}, body: text };
    }
  }
  return { meta: {}, body: text };
}

// --- Colors ---
const CALLOUT_COLORS = {
  ERROR: 'CC0000',
  WARNING: 'CC7A00',
  NOTE: '005A9E',
  INFO: '2E7D32',
};

// --- Inline formatting parser ---
function parseInlineRuns(text) {
  const runs = [];
  // Match: `code`, **bold**, *italic*, or plain text
  const pattern = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)/g;
  let pos = 0;
  let m;

  while ((m = pattern.exec(text)) !== null) {
    if (m.index > pos) {
      runs.push(new TextRun({ text: text.slice(pos, m.index) }));
    }

    if (m[1]) {
      // inline code
      runs.push(
        new TextRun({
          text: m[1].slice(1, -1),
          font: 'Consolas',
          size: 18, // 9pt
          color: '444444',
        })
      );
    } else if (m[2]) {
      // bold
      runs.push(new TextRun({ text: m[2].slice(2, -2), bold: true }));
    } else if (m[3]) {
      // italic
      runs.push(new TextRun({ text: m[3].slice(1, -1), italics: true }));
    }

    pos = m.index + m[0].length;
  }

  if (pos < text.length) {
    runs.push(new TextRun({ text: text.slice(pos) }));
  }

  if (runs.length === 0) {
    runs.push(new TextRun({ text }));
  }

  return runs;
}

// --- Metadata table ---
function createMetadataTable(meta) {
  const fields = [
    ['ID', meta.id || ''],
    ['State', meta.state || ''],
    ['Domain', meta.domain || ''],
    ['DDC', `${meta.ddc_code || ''} — ${meta.ddc_label || ''}`],
    ['Confidence', String(meta.confidence ?? '')],
    ['Tags', Array.isArray(meta.tags) ? meta.tags.join(', ') : ''],
    ['Created', meta.created || ''],
    ['Modified', meta.modified || ''],
    ['Review Date', meta.review_date || ''],
  ];

  const rows = fields.map(
    ([label, value]) =>
      new TableRow({
        children: [
          new TableCell({
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: label, bold: true, size: 18, font: 'Calibri' }),
                ],
              }),
            ],
            width: { size: 20, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.SOLID, color: 'E8E8E8', fill: 'E8E8E8' },
          }),
          new TableCell({
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: String(value), size: 18, font: 'Calibri' }),
                ],
              }),
            ],
            width: { size: 80, type: WidthType.PERCENTAGE },
          }),
        ],
      })
  );

  return new Table({
    rows,
    width: { size: 100, type: WidthType.PERCENTAGE },
  });
}

// --- Markdown table parser ---
function createMarkdownTable(tableLines) {
  const parsed = tableLines.map((line) =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((c) => c.trim())
  );

  if (parsed.length < 2) return null;

  const headers = parsed[0];
  // Filter out separator row
  const dataRows = parsed.slice(1).filter(
    (row) => !row.every((cell) => /^[\s\-:|]+$/.test(cell))
  );

  if (dataRows.length === 0) return null;

  const numCols = headers.length;

  const headerRow = new TableRow({
    children: headers.map(
      (h) =>
        new TableCell({
          children: [
            new Paragraph({
              children: [new TextRun({ text: h, bold: true, size: 18 })],
              alignment: AlignmentType.CENTER,
            }),
          ],
          shading: { type: ShadingType.SOLID, color: 'E0E0E0', fill: 'E0E0E0' },
        })
    ),
  });

  const rows = dataRows.map(
    (row) =>
      new TableRow({
        children: row.slice(0, numCols).map(
          (cellText) =>
            new TableCell({
              children: [
                new Paragraph({
                  children: parseInlineRuns(cellText).map((run) => {
                    // Ensure table text is 9pt
                    if (!run.properties?.fontSize) {
                      return new TextRun({
                        ...run.properties,
                        text: run.properties?.text || '',
                        size: 18,
                      });
                    }
                    return run;
                  }),
                }),
              ],
            })
        ),
      })
  );

  return new Table({
    rows: [headerRow, ...rows],
    width: { size: 100, type: WidthType.PERCENTAGE },
  });
}

// --- Main conversion ---
async function convert() {
  const { meta, body } = parseFrontmatter(mdText);

  const children = [];

  // Title
  const title = meta.title || path.basename(inputPath, '.md');
  children.push(
    new Paragraph({
      children: [new TextRun({ text: title, bold: true })],
      heading: HeadingLevel.TITLE,
      spacing: { after: 200 },
    })
  );

  // Metadata table
  if (Object.keys(meta).length > 0) {
    children.push(createMetadataTable(meta));
    children.push(new Paragraph({ spacing: { after: 200 } }));
  }

  // Process body
  const lines = body.split('\n');
  let i = 0;
  let inCodeBlock = false;
  let codeLines = [];

  while (i < lines.length) {
    const line = lines[i];

    // Code block toggle
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        // End code block
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: codeLines.join('\n'),
                font: 'Consolas',
                size: 18,
                color: '333333',
              }),
            ],
            indent: { left: convertInchesToTwip(0.3) },
            spacing: { before: 40, after: 40 },
          })
        );
        codeLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      i++;
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      i++;
      continue;
    }

    // Blank line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{1,4})\s+(.*)/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingLevels = [
        HeadingLevel.HEADING_1,
        HeadingLevel.HEADING_2,
        HeadingLevel.HEADING_3,
        HeadingLevel.HEADING_4,
      ];
      children.push(
        new Paragraph({
          children: [new TextRun({ text: headingMatch[2], bold: true })],
          heading: headingLevels[Math.min(level, 4) - 1],
          spacing: { before: 240, after: 120 },
        })
      );
      i++;
      continue;
    }

    // Table detection
    if (
      line.includes('|') &&
      i + 1 < lines.length &&
      /^[\s|:\-]+$/.test(lines[i + 1])
    ) {
      const tableLines = [];
      while (i < lines.length && lines[i].includes('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      const table = createMarkdownTable(tableLines);
      if (table) {
        children.push(table);
        children.push(new Paragraph({ spacing: { after: 200 } }));
      }
      continue;
    }

    // Callout blockquote: > **PREFIX:** text
    const calloutMatch = line.match(
      /^>\s*\*\*(ERROR|WARNING|NOTE|INFO):\*\*\s*(.*)/
    );
    if (calloutMatch) {
      const prefix = calloutMatch[1];
      const calloutText = calloutMatch[2];
      const color = CALLOUT_COLORS[prefix] || '333333';
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `${prefix}: `,
              bold: true,
              color,
              size: 20,
            }),
            ...parseInlineRuns(calloutText.trim()),
          ],
          indent: { left: convertInchesToTwip(0.3) },
          spacing: { before: 80, after: 80 },
        })
      );
      i++;
      continue;
    }

    // Regular blockquote
    if (line.trim().startsWith('>')) {
      const text = line.trim().replace(/^>\s*/, '');
      if (text) {
        children.push(
          new Paragraph({
            children: parseInlineRuns(text),
            indent: { left: convertInchesToTwip(0.3) },
            spacing: { after: 60 },
          })
        );
      }
      i++;
      continue;
    }

    // Numbered list
    const numMatch = line.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      children.push(
        new Paragraph({
          children: parseInlineRuns(numMatch[2]),
          numbering: { reference: 'default-numbering', level: 0 },
          spacing: { after: 60 },
        })
      );
      i++;
      continue;
    }

    // Sub-bullet (indented)
    const subBulletMatch = line.match(/^\s+[-*]\s+(.*)/);
    if (subBulletMatch) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: '  \u2013 ' }),
            ...parseInlineRuns(subBulletMatch[1]),
          ],
          indent: { left: convertInchesToTwip(0.5) },
          spacing: { after: 40 },
        })
      );
      i++;
      continue;
    }

    // Bullet list
    const bulletMatch = line.match(/^[-*]\s+(.*)/);
    if (bulletMatch) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: '\u2022 ' }),
            ...parseInlineRuns(bulletMatch[1]),
          ],
          indent: { left: convertInchesToTwip(0.25) },
          spacing: { after: 60 },
        })
      );
      i++;
      continue;
    }

    // Regular paragraph
    children.push(
      new Paragraph({
        children: parseInlineRuns(line),
        spacing: { after: 120 },
      })
    );
    i++;
  }

  // Build document
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: 'Calibri',
            size: 20, // 10pt
          },
        },
      },
    },
    numbering: {
      config: [
        {
          reference: 'default-numbering',
          levels: [
            {
              level: 0,
              format: 'decimal',
              text: '%1.',
              alignment: AlignmentType.START,
              style: { paragraph: { indent: { left: convertInchesToTwip(0.25), hanging: convertInchesToTwip(0.25) } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {},
        children,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);
  console.log(`Exported: ${outputPath}`);
}

convert().catch((err) => {
  console.error(`Error creating document: ${err.message}`);
  process.exit(1);
});
