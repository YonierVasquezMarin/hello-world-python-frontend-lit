import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { buttonStyles, focusRingStyles, resetStyles } from '@/shared/styles/shared-styles';
import { xIcon } from '@/shared/ui/icons';

@customElement('hwpf-error-banner')
export class HwpfErrorBanner extends LitElement {
  @property({ type: String })
  message: string | null = null;

  static styles = [
    resetStyles,
    buttonStyles,
    focusRingStyles,
    css`
      :host {
        display: block;
        min-width: 0;
        width: 100%;
      }

      .banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-3);
        width: 100%;
        max-width: var(--content-max-width);
        margin: 0 auto var(--space-3);
        padding: var(--space-3) var(--space-4);
        background: var(--color-danger-soft);
        border-radius: var(--radius-banner);
        color: var(--color-danger);
        min-width: 0;
      }

      .message {
        margin: 0;
        flex: 1;
        min-width: 0;
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-regular);
        line-height: var(--line-height-base);
        letter-spacing: 0;
        overflow-wrap: anywhere;
      }

      .actions {
        display: flex;
        align-items: center;
        gap: var(--space-1);
        flex-shrink: 0;
      }

      .retry {
        border: none;
        background: transparent;
        color: var(--color-danger);
        font-family: var(--font-family-base);
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
        letter-spacing: 0;
        padding: var(--space-1) var(--space-2);
        border-radius: var(--radius-action);
        cursor: pointer;
      }

      .retry:hover {
        background: var(--color-bg);
      }

      .dismiss {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--action-button);
        height: var(--action-button);
        border: none;
        border-radius: var(--radius-action);
        background: transparent;
        color: var(--color-danger);
        padding: 0;
        cursor: pointer;
      }

      .dismiss:hover {
        background: var(--color-bg);
      }

      .dismiss svg {
        width: var(--icon-xs);
        height: var(--icon-xs);
        color: var(--color-danger);
      }
    `,
  ];

  private onRetry(): void {
    this.dispatchEvent(
      new CustomEvent('hwpf-retry', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  private onDismiss(): void {
    this.dispatchEvent(
      new CustomEvent('hwpf-dismiss-error', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    if (!this.message) {
      return nothing;
    }

    return html`
      <div class="banner" role="alert">
        <p class="message">${this.message}</p>
        <div class="actions">
          <button type="button" class="retry" @click=${this.onRetry}>Reintentar</button>
          <button
            type="button"
            class="dismiss"
            aria-label="Descartar error"
            title="Descartar"
            @click=${this.onDismiss}
          >
            ${xIcon(16)}
          </button>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-error-banner': HwpfErrorBanner;
  }

  interface HTMLElementEventMap {
    'hwpf-retry': CustomEvent<void>;
    'hwpf-dismiss-error': CustomEvent<void>;
  }
}
