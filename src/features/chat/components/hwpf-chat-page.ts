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

/**
 * Chat page skeleton — full UI and wiring land in Phases 2–3.
 */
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
      }

      .main {
        flex: 1;
        min-height: 0;
        min-width: 0;
        display: flex;
        flex-direction: column;
      }

      .skeleton-note {
        margin: auto;
        padding: var(--space-6);
        color: var(--color-text-muted);
        font-size: var(--font-size-sm);
        text-align: center;
      }
    `,
  ];

  protected firstUpdated(): void {
    // Controllers are constructed for Phase 3 wiring; silence unused until then.
    void this.chat;
    void this.autoScroll;
  }

  render() {
    return html`
      <hwpf-chat-header></hwpf-chat-header>
      <main class="main">
        <hwpf-empty-state></hwpf-empty-state>
        <p class="skeleton-note">Scaffold Fase 1 — UI completa en Fase 2</p>
        <hwpf-message-list></hwpf-message-list>
        <hwpf-error-banner></hwpf-error-banner>
        <hwpf-composer></hwpf-composer>
      </main>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-chat-page': HwpfChatPage;
  }
}
