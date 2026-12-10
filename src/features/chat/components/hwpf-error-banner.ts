import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '@/shared/styles/shared-styles';
import { xIcon } from '@/shared/ui/icons';

@customElement('hwpf-error-banner')
export class HwpfErrorBanner extends LitElement {
  @property({ type: String })
  message: string | null = null;

  static styles = [
    resetStyles,
    focusRingStyles,
    css`
      :host {
        display: block;
        min-width: 0;
        padding: 0 var(--space-4);
      }

      .banner {
        display: flex;
        align-items: center;
        gap: var(--space-3);
        max-width: var(--content-max-width);
        margin: 0 auto var(--space-3);
        padding: var(--space-3) var(--space-4);
        border-radius: var(--radius-banner);
        background: var(--color-danger-soft);
        color: var(--color-danger);
        font-size: var(--font-size-sm);
        min-width: 0;
      }

      .message {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }

      .actions {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        flex-shrink: 0;
      }

      button {
        border: none;
        background: transparent;
        color: inherit;
        font: inherit;
        padding: var(--space-1);
        border-radius: var(--radius-action);
      }

      .retry {
        text-decoration: underline;
        cursor: pointer;
      }

      .dismiss {
        display: inline-flex;
        align-items: center;
        justify-content: center;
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
        <span class="message">${this.message}</span>
        <div class="actions">
          <button type="button" class="retry" @click=${this.onRetry}>Reintentar</button>
          <button
            type="button"
            class="dismiss"
            aria-label="Cerrar"
            title="Cerrar"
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
