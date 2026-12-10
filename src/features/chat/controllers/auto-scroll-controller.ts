import type { ReactiveController, ReactiveControllerHost } from 'lit';

/**
 * Skeleton AutoScrollController — full behavior lands in Phase 3.
 */
export class AutoScrollController implements ReactiveController {
  private container: HTMLElement | null = null;

  constructor(private readonly host: ReactiveControllerHost) {
    this.host.addController(this);
  }

  setContainer(element: HTMLElement | null): void {
    this.container = element;
  }

  forceScroll(): void {
    if (!this.container) {
      return;
    }
    this.container.scrollTop = this.container.scrollHeight;
  }

  hostUpdated(): void {
    // Pin-to-bottom logic will be implemented in Phase 3.
  }

  hostDisconnected(): void {
    this.container = null;
  }
}
