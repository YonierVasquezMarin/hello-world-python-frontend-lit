import { fixture, html } from '@open-wc/testing-helpers';
import { describe, expect, it, vi } from 'vitest';
import './hwpf-composer';
import type { HwpfComposer } from './hwpf-composer';

function getTextarea(el: HwpfComposer): HTMLTextAreaElement {
  const textarea = el.shadowRoot?.querySelector('textarea');
  if (!textarea) {
    throw new Error('composer textarea not found');
  }
  return textarea;
}

function getSendButton(el: HwpfComposer): HTMLButtonElement {
  const button = el.shadowRoot?.querySelector('button[type="submit"]');
  if (!(button instanceof HTMLButtonElement)) {
    throw new Error('composer send button not found');
  }
  return button;
}

async function typeValue(el: HwpfComposer, value: string): Promise<void> {
  const textarea = getTextarea(el);
  textarea.value = value;
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
  await el.updateComplete;
}

describe('hwpf-composer', () => {
  it('sends on Enter', async () => {
    const onSend = vi.fn();
    const el = await fixture<HwpfComposer>(html`<hwpf-composer></hwpf-composer>`);
    el.addEventListener('hwpf-send', ((event: CustomEvent<{ text: string }>) => {
      onSend(event.detail.text);
    }) as EventListener);

    await typeValue(el, 'Hola mundo');
    getTextarea(el).dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect(onSend).toHaveBeenCalledWith('Hola mundo');
  });

  it('does not send on Shift+Enter', async () => {
    const onSend = vi.fn();
    const el = await fixture<HwpfComposer>(html`<hwpf-composer></hwpf-composer>`);
    el.addEventListener('hwpf-send', ((event: CustomEvent<{ text: string }>) => {
      onSend(event.detail.text);
    }) as EventListener);

    await typeValue(el, 'Línea 1');
    getTextarea(el).dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Enter',
        shiftKey: true,
        bubbles: true,
        composed: true,
      }),
    );
    await el.updateComplete;

    expect(onSend).not.toHaveBeenCalled();
  });

  it('disables send button when empty or pending', async () => {
    const el = await fixture<HwpfComposer>(html`<hwpf-composer></hwpf-composer>`);

    expect(getSendButton(el).disabled).toBe(true);

    await typeValue(el, 'Texto');
    expect(getSendButton(el).disabled).toBe(false);

    el.disabled = true;
    await el.updateComplete;
    expect(getSendButton(el).disabled).toBe(true);
  });
});
