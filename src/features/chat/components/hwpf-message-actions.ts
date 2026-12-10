import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { buttonStyles, focusRingStyles, resetStyles } from '@/shared/styles/shared-styles';
import {
  checkIcon,
  copyIcon,
  rotateCcwIcon,
  thumbsDownIcon,
  thumbsUpIcon,
} from '@/shared/ui/icons';

@customElement('hwpf-message-actions')
export class HwpfMessageActions extends LitElement {
  @property({ type: String })
  content = '';

  @property({ type: Boolean, attribute: 'can-regenerate' })
  canRegenerate = false;

  @state()
  private copied = false;

  @state()
  private liked = false;

  @state()
  private disliked = false;

  private copyTimeoutId: number | null = null;

  static styles = [
    resetStyles,
    buttonStyles,
    focusRingStyles,
    css`
      :host {
        display: block;
      }

      .actions {
        display: flex;
        align-items: center;
        gap: 0;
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

      button:hover:not(:disabled) {
        background: var(--color-surface-agent);
      }

      button[aria-pressed='true'] {
        color: var(--color-primary);
      }

      button svg {
        width: var(--icon-xs);
        height: var(--icon-xs);
      }
    `,
  ];

  disconnectedCallback(): void {
    if (this.copyTimeoutId !== null) {
      window.clearTimeout(this.copyTimeoutId);
      this.copyTimeoutId = null;
    }
    super.disconnectedCallback();
  }

  private async onCopy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.content);
      this.copied = true;
      if (this.copyTimeoutId !== null) {
        window.clearTimeout(this.copyTimeoutId);
      }
      this.copyTimeoutId = window.setTimeout(() => {
        this.copied = false;
        this.copyTimeoutId = null;
      }, 1500);
    } catch {
      this.copied = false;
    }
  }

  private onRegenerate(): void {
    if (!this.canRegenerate) {
      return;
    }

    this.dispatchEvent(
      new CustomEvent('hwpf-regenerate', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  private onLike(): void {
    // TODO: send feedback to API when endpoint exists
    this.liked = !this.liked;
    this.disliked = false;
  }

  private onDislike(): void {
    // TODO: send feedback to API when endpoint exists
    this.disliked = !this.disliked;
    this.liked = false;
  }

  render() {
    return html`
      <div class="actions">
        <button type="button" aria-label="Copiar" title="Copiar" @click=${this.onCopy}>
          ${this.copied ? checkIcon(16) : copyIcon(16)}
        </button>
        <button
          type="button"
          aria-label="Regenerar"
          title="Regenerar"
          ?disabled=${!this.canRegenerate}
          @click=${this.onRegenerate}
        >
          ${rotateCcwIcon(16)}
        </button>
        <button
          type="button"
          aria-label="Me gusta"
          title="Me gusta"
          aria-pressed=${this.liked ? 'true' : 'false'}
          @click=${this.onLike}
        >
          ${thumbsUpIcon(16)}
        </button>
        <button
          type="button"
          aria-label="No me gusta"
          title="No me gusta"
          aria-pressed=${this.disliked ? 'true' : 'false'}
          @click=${this.onDislike}
        >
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

  interface HTMLElementEventMap {
    'hwpf-regenerate': CustomEvent<void>;
  }
}
