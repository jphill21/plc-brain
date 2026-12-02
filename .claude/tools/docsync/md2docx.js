// Minimal Markdown -> docx converter for vault notes (headings, paragraphs,
// bullets with nesting, checkboxes, numbered lists, tables, links, bold/italic, hr).
const fs = require('fs');
const path = require('path');
const d = require(path.join(__dirname, 'node_modules', 'docx'));
const { Document, Packer, Paragraph, TextRun, ExternalHyperlink, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, LevelFormat, HeadingLevel, AlignmentType } = d;

const [, , inFile, outFile] = process.argv;
let src = fs.readFileSync(inFile, 'utf8').replace(/\r\n/g, '\n');
if (src.startsWith('---\n')) src = src.slice(src.indexOf('\n---\n', 4) + 5);
const cut = src.indexOf('\n## Internal');
if (cut >= 0) src = src.slice(0, cut);
const lines = src.split('\n');

const FONT = 'Arial';
const CONTENT_W = 12240 - 2 * 1440;

function inline(text, base = {}) {
  const out = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g;
  let last = 0, m;
  const push = (t, o = {}) => t && out.push(new TextRun({ text: t, font: FONT, ...base, ...o }));
  while ((m = re.exec(text))) {
    push(text.slice(last, m.index));
    if (m[1]) out.push(new ExternalHyperlink({ link: m[2], children: [new TextRun({ text: m[1], style: 'Hyperlink', font: FONT, ...base })] }));
    else if (m[3]) push(m[3], { bold: true });
    else if (m[4]) push(m[4], { italics: true });
    else if (m[5]) push(m[5]);
    last = re.lastIndex;
  }
  push(text.slice(last));
  return out;
}

const children = [];
let para = [];
const flushPara = () => {
  if (para.length) children.push(new Paragraph({ children: inline(para.join(' ')), spacing: { after: 120 } }));
  para = [];
};

function cellPara(t, header) {
  return new Paragraph({ children: inline(t.trim(), header ? { bold: true } : {}), spacing: { before: 40, after: 40 } });
}

let i = 0;
while (i < lines.length) {
  const line = lines[i];
  if (/^\s*$/.test(line)) { flushPara(); i++; continue; }
  let m;
  if ((m = line.match(/^(#{1,3}) (.*)/))) {
    flushPara();
    const lvl = m[1].length;
    children.push(new Paragraph({ heading: lvl === 1 ? HeadingLevel.TITLE : lvl === 2 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2, children: inline(m[2]) }));
    i++; continue;
  }
  if (/^---\s*$/.test(line)) {
    flushPara();
    children.push(new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: 'BBBBBB', space: 1 } }, spacing: { after: 120 } }));
    i++; continue;
  }
  if (line.startsWith('|')) {
    flushPara();
    const rows = [];
    while (i < lines.length && lines[i].startsWith('|')) {
      if (!/^\|[\s:|-]+\|\s*$/.test(lines[i])) rows.push(lines[i].trim().replace(/^\||\|$/g, '').split('|'));
      i++;
    }
    const n = rows[0].length;
    const colW = Array(n).fill(Math.floor(CONTENT_W / n));
    colW[n - 1] = CONTENT_W - colW.slice(0, -1).reduce((a, b) => a + b, 0);
    children.push(new Table({
      width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: colW,
      rows: rows.map((r, ri) => new TableRow({
        tableHeader: ri === 0,
        children: colW.map((w, ci) => new TableCell({
          width: { size: w, type: WidthType.DXA },
          margins: { left: 100, right: 100 },
          shading: ri === 0 ? { type: ShadingType.CLEAR, fill: 'E8EEF4', color: 'auto' } : undefined,
          children: [cellPara(r[ci] || '', ri === 0)],
        })),
      })),
    }));
    children.push(new Paragraph({ children: [], spacing: { after: 60 } }));
    continue;
  }
  if ((m = line.match(/^(\s*)- (\[ \] )?(.*)/))) {
    flushPara();
    const level = Math.min(Math.floor(m[1].length / 2), 2);
    const box = m[2] ? '☐  ' : '';
    children.push(new Paragraph({ numbering: { reference: 'bullets', level }, children: [...(box ? [new TextRun({ text: box, font: FONT })] : []), ...inline(m[3])], spacing: { after: 60 } }));
    i++; continue;
  }
  if ((m = line.match(/^\d+\. (.*)/))) {
    flushPara();
    children.push(new Paragraph({ numbering: { reference: 'numbers', level: 0 }, children: inline(m[1]), spacing: { after: 60 } }));
    i++; continue;
  }
  para.push(line.trim());
  i++;
}
flushPara();

const bulletLevels = [0, 1, 2].map(l => ({ level: l, format: LevelFormat.BULLET, text: ['•', '◦', '▪'][l], alignment: AlignmentType.LEFT,
  style: { paragraph: { indent: { left: 360 * (l + 1), hanging: 260 } } } }));

const doc = new Document({
  creator: process.env.DOCSYNC_CREATOR || '',
  title: (src.match(/^# (.*)$/m) || [, 'Document'])[1],
  styles: {
    default: { document: { run: { font: FONT, size: 21 } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: FONT, size: 36, bold: true, color: '1F3A5F' }, paragraph: { spacing: { before: 0, after: 200 }, keepNext: true } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', run: { font: FONT, size: 28, bold: true, color: '1F3A5F' }, paragraph: { spacing: { before: 320, after: 120 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', run: { font: FONT, size: 23, bold: true, color: '2E5C8A' }, paragraph: { spacing: { before: 240, after: 80 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: [
    { reference: 'bullets', levels: bulletLevels },
    { reference: 'numbers', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 260 } } } }] },
  ] },
  sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } }, children }],
});

Packer.toBuffer(doc).then(b => { fs.writeFileSync(outFile, b); console.log('wrote', outFile, b.length, 'bytes'); });
