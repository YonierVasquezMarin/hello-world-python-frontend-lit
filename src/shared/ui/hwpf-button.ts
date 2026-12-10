import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { buttonStyles, focusRingStyles, resetStyles } from '@/shared/styles/shared-styles';

export type HwpfButtonVariant = 'primary-icon' | 'secondary' | 'ghost-icon';

@customElement('hwpf-button')
export class HwpfButton extends LitElement {
  @property({ type: String, reflect: true })
  variant: HwpfButtonVariant = 'secondary';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: String })
  type: 'button' | 'submit' | 'reset' = 'button';

  @property({ type: String, attribute: 'aria-label' })
  label = '';

  static styles = [
    resetStyles,
    buttonStyles,
    focusRingStyles,
    css`
      :host {
        display: inline-flex;
      }

      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-2);
        border-radius: var(--radius-button);
        border: var(--border-width) solid transparent;
        background: transparent;
        color: var(--color-text-default);
        padding: var(--space-2);
      }

      :host([variant='primary-icon']) button {
        width: var(--send-button);
        height: var(--send-button);
        border-radius: var(--radius-send);
        background: var(--color-primary);
        color: var(--color-on-primary);
      }

      :host([variant='secondary']) button {
        padding: var(--space-button-y) var(--space-4);
        border-color: var(--color-border-default);
        border-radius: var(--radius-button);
        color: var(--color-text-default);
        background: var(--color-bg);
      }

      :host([variant='ghost-icon']) button {
        width: var(--action-button);
        height: var(--action-button);
        border-radius: var(--radius-action);
        color: var(--color-text-muted);
      }
    `,
  ];

  render() {
    return html`
      <button type=${this.type} ?disabled=${this.disabled} aria-label=${this.label || undefined}>
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-button': HwpfButton;
  }
}
