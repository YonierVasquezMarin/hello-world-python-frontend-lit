import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { getErrorMessage, sendChatMessage } from '@/features/chat/api/chatClient';
import { clearSessionId, getSessionId, saveSessionId } from '@/features/chat/lib/sessionStorage';
import type { ChatMessage, ChatRequest } from '@/features/chat/types/chat';
import { ApiError } from '@/shared/lib/http';
import { createId } from '@/shared/lib/id';

function removeLastAgentMessage(messages: ChatMessage[]): ChatMessage[] {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    if (messages[index]?.role === 'agent') {
      return [...messages.slice(0, index), ...messages.slice(index + 1)];
    }
  }
  return messages;
}

/**
 * Reactive chat state — Lit equivalent of React's useChat.
 */
export class ChatController implements ReactiveController {
  messages: ChatMessage[] = [];
  isLoading = false;
  error: string | null = null;
  sessionId: string | null = null;

  private pendingPrompt: string | null = null;
  private abortController: AbortController | null = null;
  private requestGeneration = 0;

  constructor(private readonly host: ReactiveControllerHost) {
    this.sessionId = getSessionId();
    this.host.addController(this);
  }

  hostConnected(): void {
    this.sessionId = getSessionId();
  }

  hostDisconnected(): void {
    this.requestGeneration += 1;
    this.abortController?.abort();
    this.abortController = null;
  }

  async sendMessage(text: string): Promise<void> {
    const prompt = text.trim();
    if (!prompt || this.isLoading) {
      return;
    }

    this.messages = [
      ...this.messages,
      {
        id: createId(),
        role: 'user',
        content: prompt,
        createdAt: Date.now(),
      },
    ];
    this.host.requestUpdate();

    await this.runRequest(prompt);
  }

  async retry(): Promise<void> {
    const prompt = this.pendingPrompt;
    if (!prompt || this.isLoading) {
      return;
    }

    await this.runRequest(prompt);
  }

  async regenerate(): Promise<void> {
    if (this.isLoading) {
      return;
    }

    const lastUser = [...this.messages].reverse().find((message) => message.role === 'user');
    if (!lastUser) {
      return;
    }

    this.messages = removeLastAgentMessage(this.messages);
    this.host.requestUpdate();

    await this.runRequest(lastUser.content);
  }

  resetConversation(): void {
    this.requestGeneration += 1;
    this.abortController?.abort();
    this.abortController = null;

    this.pendingPrompt = null;
    this.isLoading = false;
    this.sessionId = null;
    this.messages = [];
    this.error = null;

    clearSessionId();
    this.host.requestUpdate();
  }

  dismissError(): void {
    this.error = null;
    this.host.requestUpdate();
  }

  private async runRequest(prompt: string): Promise<void> {
    this.abortController?.abort();

    const controller = new AbortController();
    this.abortController = controller;
    const generation = this.requestGeneration + 1;
    this.requestGeneration = generation;

    this.pendingPrompt = prompt;
    this.isLoading = true;
    this.error = null;
    this.host.requestUpdate();

    const request: ChatRequest = { prompt };
    if (this.sessionId) {
      request.sessionId = this.sessionId;
    }

    try {
      const response = await sendChatMessage(request, { signal: controller.signal });

      if (generation !== this.requestGeneration) {
        return;
      }

      saveSessionId(response.sessionId);
      this.sessionId = response.sessionId;

      this.messages = [
        ...this.messages,
        {
          id: createId(),
          role: 'agent',
          content: response.reply,
          createdAt: Date.now(),
        },
      ];

      this.pendingPrompt = null;
      this.isLoading = false;
      this.host.requestUpdate();
    } catch (caught) {
      if (generation !== this.requestGeneration) {
        return;
      }

      if (caught instanceof ApiError && caught.kind === 'aborted') {
        return;
      }

      this.isLoading = false;
      this.error = getErrorMessage(caught);
      this.host.requestUpdate();
    } finally {
      if (this.abortController === controller) {
        this.abortController = null;
      }
    }
  }
}
