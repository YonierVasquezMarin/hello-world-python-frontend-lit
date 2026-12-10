import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { MessageRole } from '@/features/chat/types/chat';
import { resetStyles } from '@/shared/styles/shared-styles';
import './hwpf-agent-avatar';
import './hwpf-markdown-content';
import './hwpf-message-actions';

@customElement('hwpf-message-bubble')
export class HwpfMessageBubble extends LitElement {
  @property({ type: String, reflect: true })
  role: MessageRole = 'agent';

  @property({ type: String })
  content = '';

  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }

      .row {
        display: flex;
        gap: var(--space-3);
        min-width: 0;
      }

      .bubble {
        max-width: var(--message-max-width-agent);
        min-width: 0;
        padding: var(--space-3) var(--space-4);
        border-radius: var(--radius-bubble) var(--radius-bubble) var(--radius-bubble)
          var(--radius-bubble-tail);
        background: var(--color-surface-agent);
        color: var(--color-text-strong);
        overflow-wrap: anywhere;
      }

      :host([role='user']) .bubble {
        margin-left: auto;
        max-width: var(--message-max-width-user);
        border-radius: var(--radius-bubble) var(--radius-bubble) var(--radius-bubble-tail)
          var(--radius-bubble);
        background: var(--color-primary);
        color: var(--color-on-primary);
      }
    `,
  ];

  render() {
    if (this.role === 'user') {
      return html`
        <div class="row">
          <div class="bubble">${this.content}</div>
        </div>
      `;
    }

    return html`
      <div class="row">
        <hwpf-agent-avatar size="sm"></hwpf-agent-avatar>
        <div class="bubble">
          <hwpf-markdown-content .content=${this.content}></hwpf-markdown-content>
          <hwpf-message-actions></hwpf-message-actions>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-message-bubble': HwpfMessageBubble;
  }
}
