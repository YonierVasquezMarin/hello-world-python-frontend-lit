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
        align-items: center;
        gap: var(--space-3);
      }

      .bubble {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        padding: var(--space-3) var(--space-4);
        border-radius: var(--radius-bubble);
        background: var(--color-surface-agent);
        color: var(--color-text-muted);
        font-size: var(--font-size-sm);
      }

      .dots {
        display: inline-flex;
        gap: var(--space-1);
      }

      .dot {
        width: var(--typing-dot);
        height: var(--typing-dot);
        border-radius: var(--radius-full);
        background: currentColor;
        opacity: 1;
        animation: pulse 1.2s ease-in-out infinite;
      }

      .dot:nth-child(2) {
        animation-delay: 0.2s;
      }

      .dot:nth-child(3) {
        animation-delay: 0.4s;
      }

      @keyframes pulse {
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
          opacity: var(--opacity-dot-mid);
        }
      }
    `,
  ];

  render() {
    return html`
      <div class="row" role="status" aria-live="polite">
        <hwpf-agent-avatar size="sm"></hwpf-agent-avatar>
        <div class="bubble">
          <span>Escribiendo…</span>
          <span class="dots" aria-hidden="true">
            <span class="dot"></span>
            <span class="dot"></span>
            <span class="dot"></span>
          </span>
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
