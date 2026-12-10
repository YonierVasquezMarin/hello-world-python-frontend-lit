import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { focusRingStyles, resetStyles, visuallyHiddenStyles } from '@/shared/styles/shared-styles';
import { plusIcon } from '@/shared/ui/icons';
import './hwpf-agent-avatar';

@customElement('hwpf-chat-header')
export class HwpfChatHeader extends LitElement {
  static styles = [
    resetStyles,
    focusRingStyles,
    visuallyHiddenStyles,
    css`
      :host {
        display: block;
        height: var(--header-height);
        flex-shrink: 0;
        min-width: 0;
        background: var(--color-bg);
      }

      header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 100%;
        padding: 0 var(--space-6);
        min-width: 0;
      }

      .agent {
        display: flex;
        align-items: center;
        gap: var(--space-3);
        min-width: 0;
      }

      .agent-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }

      .name {
        font-size: var(--font-size-lg);
        font-weight: var(--font-weight-semibold);
        line-height: var(--line-height-base);
        color: var(--color-text-strong);
        letter-spacing: 0;
      }

      .status {
        font-size: var(--font-size-xs);
        font-weight: var(--font-weight-regular);
        line-height: var(--line-height-base);
        color: var(--color-text-muted);
        letter-spacing: 0;
      }

      .new-conversation {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-2);
        flex-shrink: 0;
        padding: var(--space-button-y) var(--space-4);
        border: var(--border-width) solid var(--color-border-default);
        border-radius: var(--radius-button);
        background: var(--color-bg);
        color: var(--color-text-default);
        font-family: var(--font-family-base);
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
        letter-spacing: 0;
        cursor: pointer;
      }

      .new-conversation svg {
        width: var(--icon-sm);
        height: var(--icon-sm);
        color: var(--color-text-default);
        flex-shrink: 0;
      }

      .label {
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
        color: var(--color-text-default);
        letter-spacing: 0;
      }

      @media (max-width: 640px) {
        header {
          padding: 0 var(--space-4);
        }

        .label {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      }
    `,
  ];

  private onNewConversation(): void {
    this.dispatchEvent(
      new CustomEvent('hwpf-reset', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <header>
        <div class="agent">
          <hwpf-agent-avatar size="lg" show-status></hwpf-agent-avatar>
          <div class="agent-text">
            <span class="name">Asistente IA</span>
            <span class="status">En línea</span>
          </div>
        </div>

        <button
          type="button"
          class="new-conversation"
          aria-label="Nueva conversación"
          title="Nueva conversación"
          @click=${this.onNewConversation}
        >
          ${plusIcon(18)}
          <span class="label">Nueva conversación</span>
        </button>
      </header>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-chat-header': HwpfChatHeader;
  }

  interface HTMLElementEventMap {
    'hwpf-reset': CustomEvent<void>;
  }
}
