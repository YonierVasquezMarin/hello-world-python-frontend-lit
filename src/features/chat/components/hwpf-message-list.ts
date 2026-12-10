import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ChatMessage } from '@/features/chat/types/chat';
import { resetStyles } from '@/shared/styles/shared-styles';
import './hwpf-message-bubble';
import './hwpf-typing-indicator';

@customElement('hwpf-message-list')
export class HwpfMessageList extends LitElement {
  @property({ attribute: false })
  messages: ChatMessage[] = [];

  @property({ type: Boolean })
  isLoading = false;

  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }

      .list {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
        min-width: 0;
      }
    `,
  ];

  render() {
    return html`
      <div class="list" role="log" aria-live="polite" aria-relevant="additions">
        ${this.messages.map(
          (message) => html`
            <hwpf-message-bubble
              .role=${message.role}
              .content=${message.content}
            ></hwpf-message-bubble>
          `,
        )}
        ${this.isLoading ? html`<hwpf-typing-indicator></hwpf-typing-indicator>` : null}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-message-list': HwpfMessageList;
  }
}
