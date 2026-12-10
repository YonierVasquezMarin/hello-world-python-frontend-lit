import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { focusRingStyles, resetStyles } from '@/shared/styles/shared-styles';
import { codeXmlIcon, lightbulbIcon, pencilIcon } from '@/shared/ui/icons';

const SUGGESTIONS = [
  { label: 'Ideas creativas', icon: lightbulbIcon },
  { label: 'Ayuda con escritura', icon: pencilIcon },
  { label: 'Explicar código', icon: codeXmlIcon },
] as const;

@customElement('hwpf-suggestion-chips')
export class HwpfSuggestionChips extends LitElement {
  static styles = [
    resetStyles,
    focusRingStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }

      .chips {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--space-3);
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
        font-size: var(--font-size-sm);
      }

      @media (max-width: 640px) {
        .chips {
          flex-direction: column;
        }

        button {
          width: 100%;
          justify-content: center;
        }
      }
    `,
  ];

  private onSuggest(label: string): void {
    this.dispatchEvent(
      new CustomEvent('hwpf-suggestion', {
        detail: { label },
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
            <button type="button" @click=${() => this.onSuggest(item.label)}>
              ${item.icon(18)}
              <span>${item.label}</span>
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
    'hwpf-suggestion': CustomEvent<{ label: string }>;
  }
}
