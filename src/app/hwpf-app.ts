import { LitElement, css, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { resetStyles } from '@/shared/styles/shared-styles';
import '@/features/chat/components/hwpf-chat-page';

@customElement('hwpf-app')
export class HwpfApp extends LitElement {
  @state()
  private hasFatalError = false;

  @state()
  private fatalMessage = 'Ha ocurrido un error inesperado.';

  private readonly onWindowError = () => {
    this.hasFatalError = true;
    this.fatalMessage = 'Ha ocurrido un error inesperado.';
  };

  private readonly onUnhandledRejection = () => {
    this.hasFatalError = true;
    this.fatalMessage = 'Ha ocurrido un error inesperado.';
  };

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('error', this.onWindowError);
    window.addEventListener('unhandledrejection', this.onUnhandledRejection);
  }

  disconnectedCallback(): void {
    window.removeEventListener('error', this.onWindowError);
    window.removeEventListener('unhandledrejection', this.onUnhandledRejection);
    super.disconnectedCallback();
  }

  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        height: 100dvh;
        min-height: 100dvh;
      }

      .fatal {
        display: grid;
        place-items: center;
        height: 100%;
        padding: var(--space-6);
        text-align: center;
        color: var(--color-text-strong);
        font-family: var(--font-family-base);
      }
    `,
  ];

  render() {
    if (this.hasFatalError) {
      return html`<div class="fatal" role="alert">${this.fatalMessage}</div>`;
    }

    return html`<hwpf-chat-page></hwpf-chat-page>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-app': HwpfApp;
  }
}
