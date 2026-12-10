import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { resetStyles } from '@/shared/styles/shared-styles';
import './hwpf-agent-avatar';

@customElement('hwpf-typing-indicator')
export class HwpfTypingIndicator extends LitElement {
  static styles = [
    resetStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }

      .row {
        display: flex;
        gap: var(--space-3);
        align-items: flex-start;
        min-width: 0;
      }

      .bubble {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        padding: var(--space-3) var(--space-4);
        background: var(--color-surface-agent);
        border-radius: var(--radius-bubble-tail) var(--radius-bubble) var(--radius-bubble)
          var(--radius-bubble);
        min-width: 0;
      }

      .dots {
        display: inline-flex;
        align-items: center;
        gap: var(--space-1);
      }

      .dot {
        width: var(--typing-dot);
        height: var(--typing-dot);
        border-radius: var(--radius-full);
        background: var(--color-text-muted);
        opacity: 1;
        animation: typing-pulse 1.2s ease-in-out infinite;
      }

      .dot:nth-child(2) {
        animation-delay: 0.2s;
      }

      .dot:nth-child(3) {
        animation-delay: 0.4s;
      }

      .label {
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-regular);
        line-height: var(--line-height-base);
        color: var(--color-text-muted);
        letter-spacing: 0;
      }

      @keyframes typing-pulse {
        0%,
        100% {
          opacity: 1;
        }

        50% {
          opacity: var(--opacity-dot-dim);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .dot {
          animation: none;
        }

        .dot:nth-child(2) {
          opacity: var(--opacity-dot-mid);
        }

        .dot:nth-child(3) {
          opacity: var(--opacity-dot-dim);
        }
      }
    `,
  ];

  render() {
    return html`
      <div class="row" role="status" aria-live="polite">
        <hwpf-agent-avatar size="sm"></hwpf-agent-avatar>
        <div class="bubble">
          <span class="dots" aria-hidden="true">
            <span class="dot"></span>
            <span class="dot"></span>
            <span class="dot"></span>
          </span>
          <span class="label">Escribiendo…</span>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-typing-indicator': HwpfTypingIndicator;
  }
}
