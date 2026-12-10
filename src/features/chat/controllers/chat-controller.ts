import type { ReactiveController, ReactiveControllerHost } from 'lit';
import type { ChatMessage } from '@/features/chat/types/chat';

/**
 * Skeleton ChatController — full behavior lands in Phase 3.
 */
export class ChatController implements ReactiveController {
  messages: ChatMessage[] = [];
  isLoading = false;
  error: string | null = null;
  sessionId: string | null = null;

  constructor(private readonly host: ReactiveControllerHost) {
    this.host.addController(this);
  }

  hostConnected(): void {
    // Session restore will be implemented in Phase 3.
  }

  hostDisconnected(): void {
    // Abort in-flight requests in Phase 3.
  }

  async sendMessage(text: string): Promise<void> {
    void text;
    // Implemented in Phase 3.
  }

  async retry(): Promise<void> {
    // Implemented in Phase 3.
  }

  async regenerate(): Promise<void> {
    // Implemented in Phase 3.
  }

  resetConversation(): void {
    this.messages = [];
    this.error = null;
    this.sessionId = null;
    this.isLoading = false;
    this.host.requestUpdate();
  }

  dismissError(): void {
    this.error = null;
    this.host.requestUpdate();
  }
}
