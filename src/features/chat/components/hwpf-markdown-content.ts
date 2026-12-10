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
        overflow-wrap: anywhere;
      }

      pre,
      table {
        max-width: 100%;
        overflow-x: auto;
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
