import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resetStyles } from '@/shared/styles/shared-styles';
import { sparklesIcon } from '@/shared/ui/icons';

@customElement('hwpf-agent-avatar')
export class HwpfAgentAvatar extends LitElement {
  @property({ type: String, reflect: true })
  size: 'sm' | 'lg' = 'lg';

  static styles = [
    resetStyles,
    css`
      :host {
        display: inline-flex;
      }

      .avatar {
        display: grid;
        place-items: center;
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
    `,
  ];

  render() {
    const iconSize = this.size === 'lg' ? 22 : 18;
    return html`<div class="avatar" aria-hidden="true">${sparklesIcon(iconSize)}</div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hwpf-agent-avatar': HwpfAgentAvatar;
  }
}
