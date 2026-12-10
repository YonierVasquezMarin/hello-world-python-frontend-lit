import { LitElement, css, html } from 'lit';
import { customElement, query, state } from 'lit/decorators.js';
import type { ChatMessage } from '@/features/chat/types/chat';
import { createId } from '@/shared/lib/id';
import { resetStyles } from '@/shared/styles/shared-styles';
import './hwpf-chat-header';
import './hwpf-composer';
import './hwpf-empty-state';
import './hwpf-error-banner';
import './hwpf-message-list';

const MOCK_DELAY_MS = 900;

const MOCK_REPLY = `Un **agente de IA** es un sistema que percibe su entorno, decide qué hacer y actúa para alcanzar un objetivo.

* **Percibe:** recibe texto, datos o señales del entorno.
* **Decide:** elige la siguiente acción según reglas o un modelo.
* **Actúa:** responde, llama herramientas o ejecuta pasos.

Ejemplo de código:

\`\`\`typescript
async function askAgent(prompt: string): Promise<string> {
  const response = await fetch('/api/v1/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  const data = await response.json();
  return data.reply;
}
\`\`\`

También puede coordinar herramientas externas cuando el prompt lo requiere.`;

/**
 * Phase 2: local mock only. Replaced by ChatController in Phase 3.
 */
@customElement('hwpf-chat-page')
export class HwpfChatPage extends LitElement {
  @state()
  private messages: ChatMessage[] = [];

  @state()
  private isLoading = false;

  @state()
  private error: string | null = null;

  @query('.conversation')
  private conversationEl!: HTMLElement;

  private pendingPrompt: string | null = null;
  private mockTimerId: number | null = null;
  private generation = 0;
  private userNearBottom = true;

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

  disconnectedCallback(): void {
    this.clearMockTimer();
    super.disconnectedCallback();
  }

  protected updated(): void {
    this.maybeAutoScroll();
  }

  private clearMockTimer(): void {
    if (this.mockTimerId !== null) {
      window.clearTimeout(this.mockTimerId);
      this.mockTimerId = null;
    }
  }

  private createMessage(role: ChatMessage['role'], content: string): ChatMessage {
    return {
      id: createId(),
      role,
      content,
      createdAt: Date.now(),
    };
  }

  private onConversationScroll(): void {
    const el = this.conversationEl;
    if (!el) {
      return;
    }
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    this.userNearBottom = distanceFromBottom <= 80;
  }

  private maybeAutoScroll(force = false): void {
    const el = this.conversationEl;
    if (!el) {
      return;
    }
    if (!force && !this.userNearBottom) {
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }

  private sendMessage(text: string, options?: { skipUserMessage?: boolean }): void {
    const trimmed = text.trim();
    if (!trimmed || this.isLoading) {
      return;
    }

    this.error = null;
    this.pendingPrompt = trimmed;

    if (!options?.skipUserMessage) {
      this.messages = [...this.messages, this.createMessage('user', trimmed)];
    }

    this.isLoading = true;
    this.userNearBottom = true;
    this.maybeAutoScroll(true);

    const currentGeneration = ++this.generation;
    this.clearMockTimer();
    this.mockTimerId = window.setTimeout(() => {
      this.mockTimerId = null;
      if (currentGeneration !== this.generation) {
        return;
      }

      this.messages = [...this.messages, this.createMessage('agent', MOCK_REPLY)];
      this.isLoading = false;
      this.pendingPrompt = null;
      this.userNearBottom = true;
      this.maybeAutoScroll(true);
    }, MOCK_DELAY_MS);
  }

  private retry(): void {
    if (!this.pendingPrompt || this.isLoading) {
      return;
    }
    this.sendMessage(this.pendingPrompt, { skipUserMessage: true });
  }

  private regenerate(): void {
    if (this.isLoading) {
      return;
    }

    let lastUserContent: string | null = null;
    for (let index = this.messages.length - 1; index >= 0; index -= 1) {
      const message = this.messages[index];
      if (message?.role === 'user') {
        lastUserContent = message.content;
        break;
      }
    }

    if (!lastUserContent) {
      return;
    }

    const withoutLastAgent = [...this.messages];
    for (let index = withoutLastAgent.length - 1; index >= 0; index -= 1) {
      if (withoutLastAgent[index]?.role === 'agent') {
        withoutLastAgent.splice(index, 1);
        break;
      }
    }

    this.messages = withoutLastAgent;
    this.sendMessage(lastUserContent, { skipUserMessage: true });
  }

  private resetConversation(): void {
    this.generation += 1;
    this.clearMockTimer();
    this.messages = [];
    this.isLoading = false;
    this.error = null;
    this.pendingPrompt = null;
  }

  private dismissError(): void {
    this.error = null;
  }

  private onSend(event: CustomEvent<{ text: string }>): void {
    this.sendMessage(event.detail.text);
  }

  private onSuggestion(event: CustomEvent<{ text: string }>): void {
    this.sendMessage(event.detail.text);
  }

  render() {
    const hasMessages = this.messages.length > 0;

    return html`
      <hwpf-chat-header @hwpf-reset=${this.resetConversation}></hwpf-chat-header>

      <main class="conversation" @scroll=${this.onConversationScroll}>
        ${
          hasMessages
            ? html`
                <hwpf-message-list
                  .messages=${this.messages}
                  .isLoading=${this.isLoading}
                  @hwpf-regenerate=${this.regenerate}
                ></hwpf-message-list>
              `
            : html`
                <hwpf-empty-state
                  ?disabled=${this.isLoading}
                  @hwpf-suggestion=${this.onSuggestion}
                ></hwpf-empty-state>
              `
        }
      </main>

      <footer class="footer">
        <hwpf-error-banner
          .message=${this.error}
          @hwpf-retry=${this.retry}
          @hwpf-dismiss-error=${this.dismissError}
        ></hwpf-error-banner>
        <hwpf-composer ?disabled=${this.isLoading} @hwpf-send=${this.onSend}></hwpf-composer>
      </footer>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-chat-page': HwpfChatPage;
  }
}
