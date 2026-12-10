import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { resetStyles } from '@/shared/styles/shared-styles';
import { sparklesIcon } from '@/shared/ui/icons';
import './hwpf-suggestion-chips';

@customElement('hwpf-empty-state')
export class HwpfEmptyState extends LitElement {
  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        min-width: 0;
        padding: var(--space-6) var(--space-4);
        text-align: center;
      }

      .icon {
        display: grid;
        place-items: center;
        width: var(--empty-icon-size);
        height: var(--empty-icon-size);
        margin: 0 auto var(--space-4);
        border-radius: var(--radius-full);
        background: var(--color-primary-soft);
        color: var(--color-primary);
      }

      h1 {
        font-size: var(--font-size-xl);
        font-weight: var(--font-weight-semibold);
        line-height: var(--line-height-title);
        color: var(--color-text-strong);
        margin-bottom: var(--space-2);
      }

      p {
        color: var(--color-text-muted);
        font-size: var(--font-size-lg);
        margin-bottom: var(--space-6);
      }

      @media (max-width: 640px) {
        h1 {
          font-size: var(--font-size-xl-mobile);
        }
      }
    `,
  ];

  render() {
    return html`
      <div class="icon" aria-hidden="true">${sparklesIcon(32)}</div>
      <h1>¿En qué puedo ayudarte?</h1>
      <p>Pregúntame lo que necesites. Estoy aquí para asistirte.</p>
      <hwpf-suggestion-chips></hwpf-suggestion-chips>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-empty-state': HwpfEmptyState;
  }
}
