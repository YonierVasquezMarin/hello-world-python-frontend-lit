import type { ReactiveController, ReactiveControllerHost } from 'lit';

const NEAR_BOTTOM_THRESHOLD_PX = 80;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type HostWithShadow = ReactiveControllerHost & HTMLElement;

/**
 * Keeps a scroll container pinned to the bottom when content grows,
 * unless the user has scrolled up more than ~80px. Calling forceScroll()
 * (e.g. on user send/retry/regenerate) always scrolls to the bottom.
 */
export class AutoScrollController implements ReactiveController {
  private container: HTMLElement | null = null;
  private pinnedToBottom = true;
  private forceKey = 0;
  private previousForceKey = 0;
  private readonly onScroll = (): void => {
    this.updatePinned();
  };

  constructor(
    private readonly host: HostWithShadow,
    private readonly containerSelector = '.conversation',
  ) {
    this.host.addController(this);
  }

  /**
   * Force scroll to bottom on the next host update (user-initiated actions).
   */
  forceScroll(): void {
    this.forceKey += 1;
    this.pinnedToBottom = true;
    this.host.requestUpdate();
  }

  hostUpdated(): void {
    this.resolveContainer();

    const forceChanged = this.forceKey !== this.previousForceKey;
    this.previousForceKey = this.forceKey;

    if (!forceChanged && !this.pinnedToBottom) {
      return;
    }

    this.scrollToBottom();
    this.pinnedToBottom = true;
  }

  hostDisconnected(): void {
    this.detachScrollListener();
    this.container = null;
  }

  private resolveContainer(): void {
    const element =
      (this.host.shadowRoot?.querySelector(this.containerSelector) as HTMLElement | null) ?? null;

    if (this.container === element) {
      return;
    }

    this.detachScrollListener();
    this.container = element;
    this.attachScrollListener();
    this.updatePinned();
  }

  private updatePinned(): void {
    const node = this.container;
    if (!node) {
      return;
    }

    const distanceFromBottom = node.scrollHeight - node.scrollTop - node.clientHeight;
    this.pinnedToBottom = distanceFromBottom <= NEAR_BOTTOM_THRESHOLD_PX;
  }

  private scrollToBottom(): void {
    const node = this.container;
    if (!node) {
      return;
    }

    node.scrollTo({
      top: node.scrollHeight,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }

  private attachScrollListener(): void {
    this.container?.addEventListener('scroll', this.onScroll, { passive: true });
  }

  private detachScrollListener(): void {
    this.container?.removeEventListener('scroll', this.onScroll);
  }
}
