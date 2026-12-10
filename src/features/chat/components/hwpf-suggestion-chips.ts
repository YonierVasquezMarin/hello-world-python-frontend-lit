import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { buttonStyles, focusRingStyles, resetStyles } from '@/shared/styles/shared-styles';
import { codeXmlIcon, lightbulbIcon, pencilIcon, type IconTemplate } from '@/shared/ui/icons';

interface Suggestion {
  label: string;
  icon: IconTemplate;
}

const SUGGESTIONS: Suggestion[] = [
  { label: 'Explícame un concepto', icon: lightbulbIcon },
  { label: 'Ayúdame a redactar un correo', icon: pencilIcon },
  { label: 'Escríbeme código de ejemplo', icon: codeXmlIcon },
];

@customElement('hwpf-suggestion-chips')
export class HwpfSuggestionChips extends LitElement {
  @property({ type: Boolean })
  disabled = false;

  static styles = [
    resetStyles,
    buttonStyles,
    focusRingStyles,
    css`
      :host {
        display: block;
        width: 100%;
        min-width: 0;
      }

      .chips {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--space-3);
        width: 100%;
        min-width: 0;
      }

      button {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        padding: var(--space-3) var(--space-4);
        border: var(--border-width) solid var(--color-border-subtle);
        border-radius: var(--radius-chip);
        background: var(--color-bg);
        color: var(--color-text-default);
        font-family: var(--font-family-base);
        letter-spacing: 0;
        min-width: 0;
      }

      button svg {
        width: var(--icon-sm);
        height: var(--icon-sm);
        color: var(--color-primary);
        flex-shrink: 0;
      }

      .label {
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-medium);
        line-height: var(--line-height-base);
        color: var(--color-text-default);
      }

      @media (max-width: 640px) {
        .chips {
          flex-direction: column;
          flex-wrap: nowrap;
          align-items: stretch;
          gap: var(--space-2);
        }

        button {
          justify-content: flex-start;
          width: 100%;
        }
      }
    `,
  ];

  private onSuggest(label: string): void {
    if (this.disabled) {
      return;
    }

    this.dispatchEvent(
      new CustomEvent('hwpf-suggestion', {
        detail: { text: label },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <div class="chips">
        ${SUGGESTIONS.map(
          (item) => html`
            <button
              type="button"
              ?disabled=${this.disabled}
              @click=${() => this.onSuggest(item.label)}
            >
              ${item.icon(18)}
              <span class="label">${item.label}</span>
            </button>
          `,
        )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-suggestion-chips': HwpfSuggestionChips;
  }

  interface HTMLElementEventMap {
    'hwpf-suggestion': CustomEvent<{ text: string }>;
  }
}
