import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '@/shared/styles/shared-styles';
import { sparklesIcon } from '@/shared/ui/icons';

@customElement('hwpf-agent-avatar')
export class HwpfAgentAvatar extends LitElement {
  @property({ type: String, reflect: true })
  size: 'sm' | 'lg' = 'lg';

  @property({ type: Boolean, attribute: 'show-status' })
  showStatus = false;

  static styles = [
    resetStyles,
    css`
      :host {
        display: inline-flex;
        flex-shrink: 0;
      }

      .avatar {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--radius-full);
        background: var(--color-primary);
        color: var(--color-on-primary);
      }

      :host([size='lg']) .avatar {
        width: var(--avatar-lg);
        height: var(--avatar-lg);
      }

      :host([size='sm']) .avatar {
        width: var(--avatar-sm);
        height: var(--avatar-sm);
      }

      .status {
        position: absolute;
        right: 0;
        bottom: 0;
        width: var(--status-dot);
        height: var(--status-dot);
        border-radius: var(--radius-full);
        background: var(--color-status-online);
        border: var(--status-dot-border) solid var(--color-bg);
        box-sizing: border-box;
      }
    `,
  ];

  render() {
    const iconSize = this.size === 'lg' ? 22 : 18;

    return html`
      <div class="avatar" aria-hidden=${this.showStatus ? 'false' : 'true'}>
        ${sparklesIcon(iconSize)}
        ${this.showStatus ? html`<span class="status" aria-hidden="true"></span>` : null}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-agent-avatar': HwpfAgentAvatar;
  }
}
