import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  buttonStyles,
  focusRingStyles,
  resetStyles,
  visuallyHiddenStyles,
} from '@/shared/styles/shared-styles';
import { arrowUpIcon } from '@/shared/ui/icons';

@customElement('hwpf-composer')
export class HwpfComposer extends LitElement {
  @property({ type: Boolean })
  disabled = false;

  @state()
  private value = '';

  static styles = [
    resetStyles,
    buttonStyles,
    focusRingStyles,
    visuallyHiddenStyles,
    css`
      :host {
        display: block;
        min-width: 0;
        padding: var(--space-4);
      }

      form {
        display: flex;
        align-items: flex-end;
        gap: var(--space-3);
        max-width: var(--content-max-width);
        margin: 0 auto;
        padding: var(--space-3) var(--space-4);
        border: var(--border-width) solid var(--color-border-default);
        border-radius: var(--radius-composer);
        box-shadow: var(--shadow-composer);
        background: var(--color-bg);
        min-width: 0;
      }

      textarea {
        flex: 1;
        min-width: 0;
        resize: none;
        border: none;
        outline: none;
        background: transparent;
        color: var(--color-text-strong);
        font-size: var(--font-size-lg);
        line-height: var(--line-height-base);
        max-height: calc(var(--line-height-base) * 1em * var(--composer-max-lines));
      }

      textarea::placeholder {
        color: var(--color-text-placeholder);
      }

      button {
        flex-shrink: 0;
        width: var(--send-button);
        height: var(--send-button);
        border: none;
        border-radius: var(--radius-send);
        background: var(--color-primary);
        color: var(--color-on-primary);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }
    `,
  ];

  private onInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    this.value = target.value;
  }

  private onSubmit(event: Event): void {
    event.preventDefault();
    const text = this.value.trim();
    if (!text || this.disabled) {
      return;
    }

    this.dispatchEvent(
      new CustomEvent('hwpf-send', {
        detail: { text },
        bubbles: true,
        composed: true,
      }),
    );
    this.value = '';
  }

  render() {
    const canSend = this.value.trim().length > 0 && !this.disabled;

    return html`
      <form @submit=${this.onSubmit}>
        <label class="visually-hidden" for="message">Mensaje</label>
        <textarea
          id="message"
          rows="1"
          placeholder="Escribe un mensaje…"
          .value=${this.value}
          ?disabled=${this.disabled}
          @input=${this.onInput}
        ></textarea>
        <button type="submit" aria-label="Enviar" title="Enviar" ?disabled=${!canSend}>
          ${arrowUpIcon(20)}
        </button>
      </form>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-composer': HwpfComposer;
  }

  interface HTMLElementEventMap {
    'hwpf-send': CustomEvent<{ text: string }>;
  }
}
