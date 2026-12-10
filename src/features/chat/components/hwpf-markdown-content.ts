import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { renderMarkdown } from '@/features/chat/lib/markdown';
import { resetStyles } from '@/shared/styles/shared-styles';

@customElement('hwpf-markdown-content')
export class HwpfMarkdownContent extends LitElement {
  @property({ type: String })
  content = '';

  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        min-width: 0;
        font-size: var(--font-size-md);
        font-weight: var(--font-weight-regular);
        line-height: var(--line-height-base);
        color: var(--color-text-strong);
        letter-spacing: 0;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      :host > :first-child {
        margin-top: 0;
      }

      :host > :last-child {
        margin-bottom: 0;
      }

      p {
        margin: 0;
      }

      p + p {
        margin-top: var(--space-3);
      }

      ul,
      ol {
        margin: var(--space-3) 0;
        padding-left: var(--list-indent);
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
      }

      li {
        margin: 0;
      }

      strong {
        font-weight: var(--font-weight-semibold);
      }

      em {
        font-style: italic;
      }

      a {
        color: var(--color-primary);
      }

      code {
        font-family:
          ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New',
          monospace;
        font-size: var(--font-size-sm);
        background: var(--color-bg);
        border-radius: var(--radius-code);
        padding: var(--code-padding-y) var(--code-padding-x);
      }

      pre {
        margin: var(--space-3) 0;
        padding: var(--space-3) var(--space-4);
        background: var(--color-text-strong);
        color: var(--color-on-primary);
        border-radius: var(--radius-pre);
        overflow-x: auto;
        max-width: 100%;
      }

      pre code {
        background: transparent;
        color: inherit;
        padding: 0;
        border-radius: 0;
        font-size: var(--font-size-sm);
      }

      blockquote {
        margin: var(--space-3) 0;
        padding-left: var(--space-4);
        border-left: var(--space-1) solid var(--color-border-default);
        color: var(--color-text-muted);
      }

      table {
        width: 100%;
        max-width: 100%;
        border-collapse: collapse;
        margin: var(--space-3) 0;
        font-size: var(--font-size-sm);
        display: block;
        overflow-x: auto;
      }

      th,
      td {
        border: var(--border-width) solid var(--color-border-subtle);
        padding: var(--space-2) var(--space-3);
        text-align: left;
      }

      th {
        background: var(--color-surface-agent);
        font-weight: var(--font-weight-semibold);
      }
    `,
  ];

  render() {
    if (!this.content) {
      return html``;
    }

    return html`${unsafeHTML(renderMarkdown(this.content))}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-markdown-content': HwpfMarkdownContent;
  }
}
