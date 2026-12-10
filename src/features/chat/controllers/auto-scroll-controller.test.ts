import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { fixture } from '@open-wc/testing-helpers';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AutoScrollController } from './auto-scroll-controller';

function createMatchMedia(matchesReducedMotion: boolean) {
  return (query: string): MediaQueryList =>
    ({
      matches: matchesReducedMotion && query.includes('prefers-reduced-motion: reduce'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }) as MediaQueryList;
}

@customElement('hwpf-test-scroll-host')
class HwpfTestScrollHost extends LitElement {
  readonly autoScroll = new AutoScrollController(this);

  static styles = css`
    .conversation {
      height: 200px;
      overflow: auto;
    }

    .inner {
      height: 500px;
    }
  `;

  render() {
    return html`
      <div class="conversation">
        <div class="inner"></div>
      </div>
    `;
  }
}

describe('AutoScrollController', () => {
  const scrollTo = vi.fn();

  beforeEach(() => {
    window.matchMedia = createMatchMedia(false);
  });

  afterEach(() => {
    scrollTo.mockReset();
    vi.restoreAllMocks();
  });

  async function mountHost(): Promise<HwpfTestScrollHost> {
    const host = await fixture<HwpfTestScrollHost>(
      document.createElement('hwpf-test-scroll-host') as HwpfTestScrollHost,
    );
    const container = host.shadowRoot?.querySelector('.conversation');
    if (!(container instanceof HTMLElement)) {
      throw new Error('conversation container missing');
    }

    Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 500 });
    Object.defineProperty(container, 'clientHeight', { configurable: true, value: 200 });
    Object.defineProperty(container, 'scrollTop', {
      configurable: true,
      writable: true,
      value: 300,
    });
    container.scrollTo = scrollTo as unknown as typeof container.scrollTo;

    host.requestUpdate();
    await host.updateComplete;
    return host;
  }

  it('scrolls to bottom on update when pinned near bottom', async () => {
    await mountHost();

    expect(scrollTo).toHaveBeenCalledWith({
      top: 500,
      behavior: 'smooth',
    });
  });

  it('forceScroll scrolls even after the user scrolled up', async () => {
    const host = await mountHost();
    const container = host.shadowRoot?.querySelector('.conversation') as HTMLElement;

    Object.defineProperty(container, 'scrollTop', {
      configurable: true,
      writable: true,
      value: 0,
    });
    container.dispatchEvent(new Event('scroll'));
    scrollTo.mockClear();

    host.requestUpdate();
    await host.updateComplete;
    expect(scrollTo).not.toHaveBeenCalled();

    host.autoScroll.forceScroll();
    await host.updateComplete;

    expect(scrollTo).toHaveBeenCalledWith({
      top: 500,
      behavior: 'smooth',
    });
  });

  it('uses auto behavior when prefers-reduced-motion is set', async () => {
    window.matchMedia = createMatchMedia(true);
    await mountHost();

    expect(scrollTo).toHaveBeenCalledWith({
      top: 500,
      behavior: 'auto',
    });
  });
});
