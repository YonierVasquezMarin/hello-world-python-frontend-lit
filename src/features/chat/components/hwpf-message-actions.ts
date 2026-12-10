import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '@/shared/styles/shared-styles';
import { copyIcon, rotateCcwIcon, thumbsDownIcon, thumbsUpIcon } from '@/shared/ui/icons';

@customElement('hwpf-message-actions')
export class HwpfMessageActions extends LitElement {
  static styles = [
    resetStyles,
    focusRingStyles,
    css`
      :host {
        display: block;
      }

      .actions {
        display: flex;
        gap: var(--space-1);
        margin-top: var(--space-2);
      }

      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--action-button);
        height: var(--action-button);
        border: none;
        border-radius: var(--radius-action);
        background: transparent;
        color: var(--color-text-muted);
        padding: 0;
      }
    `,
  ];

  render() {
    return html`
      <div class="actions">
        <button type="button" aria-label="Copiar" title="Copiar">${copyIcon(16)}</button>
        <button type="button" aria-label="Regenerar" title="Regenerar">${rotateCcwIcon(16)}</button>
        <button type="button" aria-label="Me gusta" title="Me gusta" aria-pressed="false">
          ${thumbsUpIcon(16)}
        </button>
        <button type="button" aria-label="No me gusta" title="No me gusta" aria-pressed="false">
          ${thumbsDownIcon(16)}
        </button>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-message-actions': HwpfMessageActions;
  }
}
