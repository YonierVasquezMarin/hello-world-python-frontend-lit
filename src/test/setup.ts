/**
 * Vitest + happy-dom setup for Lit web components (no browser required).
 *
 * happy-dom exposes Node.prototype.nodeName as a getter that returns '' when
 * called via the prototype (DOMPurify ≥ 3.4.8 does this for anti-clobbering).
 * Without this patch, DOMPurify keeps disallowed tags/attrs in tests while
 * real browsers sanitize correctly. See happy-dom#2182.
 */
Object.defineProperty(Node.prototype, 'nodeName', {
  configurable: true,
  enumerable: true,
  get() {
    switch (this.nodeType) {
      case Node.ELEMENT_NODE:
        return (this as Element).tagName;
      case Node.TEXT_NODE:
        return '#text';
      case Node.CDATA_SECTION_NODE:
        return '#cdata-section';
      case Node.COMMENT_NODE:
        return '#comment';
      case Node.DOCUMENT_NODE:
        return '#document';
      case Node.DOCUMENT_TYPE_NODE:
        return '#document-type';
      case Node.DOCUMENT_FRAGMENT_NODE:
        return '#document-fragment';
      default:
        return '';
    }
  },
});
