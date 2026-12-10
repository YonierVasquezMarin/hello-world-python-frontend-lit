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

  @property({ type: Boolean, attribute: 'is-last-agent' })
  isLastAgent = false;

  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        min-width: 0;
        width: 100%;
      }

      .user-row {
        display: flex;
        justify-content: flex-end;
        min-width: 0;
      }

      .user-bubble {
        max-width: var(--message-max-width-user);
        min-width: 0;
        padding: var(--space-3) var(--space-4);
        background: var(--color-primary);
        color: var(--color-on-primary);
        font-size: var(--font-size-md);
        font-weight: var(--font-weight-regular);
        line-height: var(--line-height-base);
        letter-spacing: 0;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        word-break: break-word;
        border-radius: var(--radius-bubble) var(--radius-bubble) var(--radius-bubble-tail)
          var(--radius-bubble);
      }

      .agent-row {
        display: flex;
        gap: var(--space-3);
        align-items: flex-start;
        min-width: 0;
      }

      .agent-column {
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
        max-width: var(--message-max-width-agent);
        min-width: 0;
      }

      .agent-bubble {
        min-width: 0;
        padding: var(--space-3) var(--space-4);
        background: var(--color-surface-agent);
        color: var(--color-text-strong);
        font-size: var(--font-size-md);
        font-weight: var(--font-weight-regular);
        line-height: var(--line-height-base);
        border-radius: var(--radius-bubble-tail) var(--radius-bubble) var(--radius-bubble)
          var(--radius-bubble);
        overflow-wrap: anywhere;
      }

      @media (max-width: 640px) {
        .agent-column {
          flex: 1;
          max-width: none;
        }
      }
    `,
  ];

  render() {
    if (this.role === 'user') {
      return html`
        <div class="user-row">
          <div class="user-bubble">${this.content}</div>
        </div>
      `;
    }

    return html`
      <div class="agent-row">
        <hwpf-agent-avatar size="sm"></hwpf-agent-avatar>
        <div class="agent-column">
          <div class="agent-bubble">
            <hwpf-markdown-content .content=${this.content}></hwpf-markdown-content>
          </div>
          <hwpf-message-actions
            .content=${this.content}
            ?can-regenerate=${this.isLastAgent}
          ></hwpf-message-actions>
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
