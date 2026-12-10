import DOMPurify from 'dompurify';
import { marked } from 'marked';

marked.setOptions({
  gfm: true,
  breaks: false,
});

DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A') {
    node.setAttribute('target', '_blank');
    node.setAttribute('rel', 'noopener noreferrer');
  }
});

const PURIFY_CONFIG = {
  FORBID_TAGS: ['script', 'iframe', 'object', 'embed', 'form'],
  FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur'],
};

export function renderMarkdown(md: string): string {
  const rawHtml = marked.parse(md, { async: false }) as string;
  // Two passes: under happy-dom, DOMPurify can leave event handlers / javascript:
  // URLs when <script> nodes are present in the same tree walk (happy-dom#2182).
  // Real browsers usually need one pass; the second is cheap defense-in-depth.
  const firstPass = String(DOMPurify.sanitize(rawHtml, PURIFY_CONFIG));
  return String(DOMPurify.sanitize(firstPass, PURIFY_CONFIG));
}
