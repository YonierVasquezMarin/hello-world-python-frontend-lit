import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { AutoScrollController } from '@/features/chat/controllers/auto-scroll-controller';
import { ChatController } from '@/features/chat/controllers/chat-controller';
import { resetStyles } from '@/shared/styles/shared-styles';
import './hwpf-chat-header';
import './hwpf-composer';
import './hwpf-empty-state';
import './hwpf-error-banner';
import './hwpf-message-list';

@customElement('hwpf-chat-page')
export class HwpfChatPage extends LitElement {
  private readonly chat = new ChatController(this);
  private readonly autoScroll = new AutoScrollController(this);

  static styles = [
    resetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-width: 0;
        background: var(--color-bg);
        font-family: var(--font-family-base);
        overflow: hidden;
      }

      .conversation {
        flex: 1;
        min-height: 0;
        min-width: 0;
        overflow-x: hidden;
        overflow-y: auto;
        padding: var(--space-8);
        display: flex;
        flex-direction: column;
      }

      .footer {
        flex-shrink: 0;
        min-width: 0;
        padding: var(--space-4) var(--space-8);
        background: var(--color-bg);
      }

      @media (max-width: 640px) {
        .conversation {
          padding: var(--space-6) var(--space-4);
        }

        .footer {
          padding: var(--space-3) var(--space-4);
        }
      }
    `,
  ];

  private onSend(event: CustomEvent<{ text: string }>): void {
    this.autoScroll.forceScroll();
    void this.chat.sendMessage(event.detail.text);
  }

  private onSuggestion(event: CustomEvent<{ text: string }>): void {
    this.autoScroll.forceScroll();
    void this.chat.sendMessage(event.detail.text);
  }

  private onRetry(): void {
    this.autoScroll.forceScroll();
    void this.chat.retry();
  }

  private onRegenerate(): void {
    this.autoScroll.forceScroll();
    void this.chat.regenerate();
  }

  private onReset(): void {
    this.chat.resetConversation();
  }

  private onDismissError(): void {
    this.chat.dismissError();
  }

  render() {
    const hasMessages = this.chat.messages.length > 0;

    return html`
      <hwpf-chat-header @hwpf-reset=${this.onReset}></hwpf-chat-header>

      <main class="conversation">
        ${
          hasMessages
            ? html`
                <hwpf-message-list
                  .messages=${this.chat.messages}
                  .isLoading=${this.chat.isLoading}
                  @hwpf-regenerate=${this.onRegenerate}
                ></hwpf-message-list>
              `
            : html`
                <hwpf-empty-state
                  ?disabled=${this.chat.isLoading}
                  @hwpf-suggestion=${this.onSuggestion}
                ></hwpf-empty-state>
              `
        }
      </main>

      <footer class="footer">
        <hwpf-error-banner
          .message=${this.chat.error}
          @hwpf-retry=${this.onRetry}
          @hwpf-dismiss-error=${this.onDismissError}
        ></hwpf-error-banner>
        <hwpf-composer ?disabled=${this.chat.isLoading} @hwpf-send=${this.onSend}></hwpf-composer>
      </footer>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-chat-page': HwpfChatPage;
  }
}
