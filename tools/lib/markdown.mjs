// A small reader of markdown structure: enough to tell prose from code and
// to find headings. Vale parses markdown fully for doc-lint. These scripts
// need only the block level, so they take no parser dependency.
import fs from 'node:fs';

// The GitHub anchor of a heading.
export const anchor = text =>
  text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');

// Each line of a document as { n, text, kind, section }: kind is 'heading',
// 'prose', 'code', 'frontmatter' or 'blank', and section is the index of
// the heading the line is under (-1 before the first).
export function readLines(file) {
  const out = [];
  const headings = [];
  let fence = null;
  let front = false;
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  if (lines.at(-1) === '') lines.pop();
  lines.forEach((text, i) => {
    let kind = 'prose';
    if (i === 0 && text === '---') front = true;
    if (front) {
      kind = 'frontmatter';
      if (i > 0 && (text === '---' || text === '...')) front = false;
    } else if (fence) {
      kind = 'code';
      if (text.trimStart().startsWith(fence) && /^\s*(`{3,}|~{3,})\s*$/.test(text)) fence = null;
    } else {
      const open = /^\s{0,3}(`{3,}|~{3,})/.exec(text);
      const h = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(text);
      if (open) {
        fence = open[1];
        kind = 'code';
      } else if (h) {
        kind = 'heading';
        headings.push({ line: i + 1, level: h[1].length, text: h[2], anchor: anchor(h[2]) });
      } else if (!text.trim()) kind = 'blank';
      else if (/^( {4}|\t)/.test(text) && (out.at(-1)?.kind === 'blank' || out.at(-1)?.kind === 'code')) kind = 'code';
    }
    out.push({ n: i + 1, text, kind, section: headings.length - 1 });
  });
  return { lines: out, headings };
}

export const words = text => (text.match(/[^\s]*[\p{L}\p{N}][^\s]*/gu) ?? []).length;
