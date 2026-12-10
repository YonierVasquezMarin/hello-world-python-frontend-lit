import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '@/shared/styles/shared-styles';
import { sparklesIcon } from '@/shared/ui/icons';
import './hwpf-suggestion-chips';

@customElement('hwpf-empty-state')
export class HwpfEmptyState extends LitElement {
  @property({ type: Boolean })
  disabled = false;

  static styles = [
    resetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--space-6);
        width: 100%;
        max-width: var(--content-max-width);
        margin: 0 auto;
        flex: 1;
        min-height: 0;
        min-width: 0;
      }

      .greeting {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-4);
        text-align: center;
        min-width: 0;
        width: 100%;
      }

      .icon-circle {
        display: flex;
        align-items: center;
        justify-content: center;
        width: var(--empty-icon-size);
        height: var(--empty-icon-size);
        border-radius: var(--radius-full);
        background: var(--color-primary-soft);
        color: var(--color-primary);
        flex-shrink: 0;
      }

      h1 {
        margin: 0;
        font-size: var(--font-size-xl);
        font-weight: var(--font-weight-semibold);
        line-height: var(--line-height-title);
        color: var(--color-text-strong);
        letter-spacing: 0;
        text-align: center;
        overflow-wrap: anywhere;
      }

      .subtitle {
        margin: 0;
        font-size: var(--font-size-lg);
        font-weight: var(--font-weight-regular);
        line-height: var(--line-height-base);
        color: var(--color-text-muted);
        letter-spacing: 0;
        text-align: center;
      }

      .hide-on-mobile {
        display: inline;
      }

      .show-on-mobile {
        display: none;
      }

      @media (max-width: 640px) {
        h1 {
          font-size: var(--font-size-xl-mobile);
        }

        .subtitle {
          font-size: var(--font-size-sm);
        }

        .hide-on-mobile {
          display: none;
        }

        .show-on-mobile {
          display: inline;
        }
      }
    `,
  ];

  render() {
    return html`
      <div class="greeting">
        <div class="icon-circle" aria-hidden="true">${sparklesIcon(32)}</div>
        <h1>¿En qué te puedo ayudar?</h1>
        <p class="subtitle">
          <span class="hide-on-mobile">Escribe un mensaje o elige una de estas sugerencias.</span>
          <span class="show-on-mobile">Escribe un mensaje o elige una sugerencia.</span>
        </p>
      </div>
      <hwpf-suggestion-chips ?disabled=${this.disabled}></hwpf-suggestion-chips>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-empty-state': HwpfEmptyState;
  }
}
