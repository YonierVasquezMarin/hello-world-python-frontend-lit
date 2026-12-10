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
        width: 100%;
        max-width: var(--content-max-width);
        margin: 0 auto;
        min-width: 0;
      }

      .list {
        display: flex;
        flex-direction: column;
        gap: var(--space-6);
        width: 100%;
        min-width: 0;
      }
    `,
  ];

  private get lastAgentIndex(): number {
    for (let index = this.messages.length - 1; index >= 0; index -= 1) {
      if (this.messages[index]?.role === 'agent') {
        return index;
      }
    }
    return -1;
  }

  render() {
    const lastAgentIndex = this.lastAgentIndex;

    return html`
      <div class="list" role="log" aria-live="polite" aria-relevant="additions">
        ${this.messages.map(
          (message, index) => html`
            <hwpf-message-bubble
              .role=${message.role}
              .content=${message.content}
              ?is-last-agent=${index === lastAgentIndex}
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
