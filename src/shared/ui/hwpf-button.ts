import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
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

  @property({ type: String })
  title = '';

  @property({ type: Boolean, attribute: 'pressed' })
  pressed: boolean | undefined;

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
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
        letter-spacing: 0;
        font-family: var(--font-family-base);
        width: 100%;
      }

      :host([variant='primary-icon']) button {
        width: var(--send-button);
        height: var(--send-button);
        flex-shrink: 0;
        border-radius: var(--radius-send);
        background: var(--color-primary);
        color: var(--color-on-primary);
        padding: 0;
      }

      :host([variant='primary-icon']) button:hover:not(:disabled) {
        filter: brightness(var(--brightness-hover));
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
        padding: 0;
      }

      :host([variant='ghost-icon']) button:hover:not(:disabled) {
        background: var(--color-surface-agent);
      }

      :host([variant='ghost-icon']) button[aria-pressed='true'] {
        color: var(--color-primary);
      }
    `,
  ];

  render() {
    const ariaPressed = this.pressed === undefined ? undefined : this.pressed ? 'true' : 'false';

    return html`
      <button
        type=${this.type}
        ?disabled=${this.disabled}
        aria-label=${ifDefined(this.label || undefined)}
        title=${ifDefined(this.title || undefined)}
        aria-pressed=${ifDefined(ariaPressed)}
      >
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
