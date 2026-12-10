import { LitElement, css, html } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import {
  buttonStyles,
  focusRingStyles,
  resetStyles,
  visuallyHiddenStyles,
} from '@/shared/styles/shared-styles';
import { arrowUpIcon } from '@/shared/ui/icons';

function getComposerMetrics(): { lineHeightPx: number; maxLines: number } {
  const root = getComputedStyle(document.documentElement);
  const fontSize = parseFloat(root.getPropertyValue('--font-size-lg')) || 16;
  const lineHeight = parseFloat(root.getPropertyValue('--line-height-base')) || 1.5;
  const maxLines = parseFloat(root.getPropertyValue('--composer-max-lines')) || 6;

  return {
    lineHeightPx: fontSize * lineHeight,
    maxLines,
  };
}

@customElement('hwpf-composer')
export class HwpfComposer extends LitElement {
  @property({ type: Boolean })
  disabled = false;

  @state()
  private value = '';

  @query('#message')
  private textarea!: HTMLTextAreaElement;

  private wasDisabled = false;

  static styles = [
    resetStyles,
    buttonStyles,
    focusRingStyles,
    visuallyHiddenStyles,
    css`
      :host {
        display: block;
        width: 100%;
        min-width: 0;
      }

      form {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        width: 100%;
        max-width: var(--content-max-width);
        margin: 0 auto;
        min-width: 0;
      }

      .field {
        display: flex;
        align-items: flex-end;
        gap: var(--space-3);
        padding: var(--space-3) var(--space-3) var(--space-3) var(--space-5);
        background: var(--color-bg);
        border: var(--border-width) solid var(--color-border-default);
        border-radius: var(--radius-composer);
        box-shadow: var(--shadow-composer);
        min-width: 0;
      }

      .field:focus-within {
        border-color: var(--color-primary);
        box-shadow:
          var(--shadow-composer),
          0 0 0 var(--focus-ring-width) var(--color-primary-soft);
      }

      textarea {
        flex: 1;
        min-width: 0;
        border: none;
        outline: none;
        resize: none;
        background: transparent;
        padding: 0;
        font-size: var(--font-size-lg);
        font-weight: var(--font-weight-regular);
        line-height: var(--line-height-base);
        color: var(--color-text-strong);
        letter-spacing: 0;
        font-family: var(--font-family-base);
        overflow-y: hidden;
      }

      textarea::placeholder {
        color: var(--color-text-placeholder);
      }

      textarea:focus {
        outline: none;
      }

      .send {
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

      .send:hover:not(:disabled) {
        filter: brightness(var(--brightness-hover));
      }

      .send svg {
        width: var(--icon-md);
        height: var(--icon-md);
      }

      .hint {
        margin: 0;
        text-align: center;
        font-size: var(--font-size-xs);
        font-weight: var(--font-weight-regular);
        line-height: var(--line-height-base);
        color: var(--color-text-placeholder);
        letter-spacing: 0;
      }
    `,
  ];

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has('value') || changed.has('disabled')) {
      this.adjustTextareaHeight();
    }

    if (changed.has('disabled')) {
      if (this.wasDisabled && !this.disabled) {
        this.focusTextarea();
      }
      this.wasDisabled = this.disabled;
    }
  }

  private adjustTextareaHeight(): void {
    const textarea = this.textarea;
    if (!textarea) {
      return;
    }

    const { lineHeightPx, maxLines } = getComposerMetrics();
    textarea.style.height = 'auto';
    const maxHeight = lineHeightPx * maxLines;
    const nextHeight = Math.min(textarea.scrollHeight, maxHeight);
    textarea.style.height = `${nextHeight}px`;
    textarea.style.overflowY = textarea.scrollHeight > maxHeight ? 'auto' : 'hidden';
  }

  private focusTextarea(): void {
    requestAnimationFrame(() => {
      this.textarea?.focus();
    });
  }

  private onInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    this.value = target.value;
  }

  private submit(): void {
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
    this.focusTextarea();
  }

  private onSubmit(event: Event): void {
    event.preventDefault();
    this.submit();
  }

  private onKeyDown(event: KeyboardEvent): void {
    if (event.isComposing) {
      return;
    }

    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    }
  }

  render() {
    const canSend = this.value.trim().length > 0 && !this.disabled;

    return html`
      <form @submit=${this.onSubmit}>
        <div class="field">
          <label class="visually-hidden" for="message">Mensaje</label>
          <textarea
            id="message"
            rows="1"
            placeholder="Escribe tu mensaje…"
            .value=${this.value}
            ?disabled=${this.disabled}
            @input=${this.onInput}
            @keydown=${this.onKeyDown}
          ></textarea>
          <button
            type="submit"
            class="send"
            aria-label="Enviar mensaje"
            title="Enviar mensaje"
            ?disabled=${!canSend}
          >
            ${arrowUpIcon(20, 2.2)}
          </button>
        </div>
        <p class="hint">Enter para enviar · Shift+Enter para nueva línea</p>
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
