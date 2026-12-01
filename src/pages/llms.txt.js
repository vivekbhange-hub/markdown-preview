// /llms.txt: a plain summary for AI search and answer engines.
import { SITE, TOOL_PAGES } from '../data/site.js';

export function GET() {
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.name} (${SITE.origin}) is a free, open-source Markdown editor with live preview that runs entirely in the browser. It supports GitHub Flavored Markdown (tables, task lists, strikethrough), footnotes, code highlighting, KaTeX maths and Mermaid diagrams, exports to HTML and PDF, and shares documents as links that carry the text in the URL fragment. Nothing is uploaded.`,
    '',
    'Key facts:',
    `- Price: free, no sign-up. Licence: MIT. Source: ${SITE.repo}`,
    '- Privacy: rendering happens on the device; drafts stay in local storage; the page may only connect to its own origin. Output is sanitised with DOMPurify.',
    `- Made by ${SITE.author} (${SITE.authorUrl}).`,
    '',
    '## Pages',
    '',
    ...TOOL_PAGES.map((p) => `- [${p.h1}](${SITE.origin}/${p.slug ? p.slug + '/' : ''}): ${p.description}`),
    `- [Markdown cheat sheet](${SITE.origin}/markdown-cheat-sheet/): every Markdown syntax with a rendered example.`,
    '',
    '## Related',
    '',
    `- [Private PDF tools](${SITE.pdfTools}/): free PDF tools that run in the browser, by the same author.`,
    `- [More free tools](${SITE.hub})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
