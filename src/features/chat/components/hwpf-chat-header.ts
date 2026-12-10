import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { resetStyles } from '@/shared/styles/shared-styles';
import './hwpf-agent-avatar';

@customElement('hwpf-chat-header')
export class HwpfChatHeader extends LitElement {
  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        height: var(--header-height);
        min-width: 0;
      }

      header {
        display: flex;
        align-items: center;
        gap: var(--space-3);
        height: 100%;
        padding: 0 var(--space-4);
      }

      .title {
        font-size: var(--font-size-lg);
        font-weight: var(--font-weight-semibold);
        color: var(--color-text-strong);
      }
    `,
  ];

  render() {
    return html`
      <header>
        <hwpf-agent-avatar size="lg"></hwpf-agent-avatar>
        <span class="title">Asistente IA</span>
      </header>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-chat-header': HwpfChatHeader;
  }
}
