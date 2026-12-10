import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '@/shared/lib/http';
import { clearSessionId, getSessionId, saveSessionId } from '@/features/chat/lib/sessionStorage';
import { ChatController } from './chat-controller';

vi.mock('@/features/chat/api/chatClient', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/features/chat/api/chatClient')>();
  return {
    ...actual,
    sendChatMessage: vi.fn(),
  };
});

import { sendChatMessage } from '@/features/chat/api/chatClient';

const sendChatMessageMock = vi.mocked(sendChatMessage);

class TestHost implements ReactiveControllerHost {
  private readonly controllers: ReactiveController[] = [];

  addController(controller: ReactiveController): void {
    this.controllers.push(controller);
    controller.hostConnected?.();
  }

  removeController(controller: ReactiveController): void {
    const index = this.controllers.indexOf(controller);
    if (index >= 0) {
      this.controllers.splice(index, 1);
    }
  }

  requestUpdate(): void {
    // no-op for unit tests
  }

  get updateComplete(): Promise<boolean> {
    return Promise.resolve(true);
  }

  disconnect(): void {
    for (const controller of [...this.controllers]) {
      controller.hostDisconnected?.();
      this.removeController(controller);
    }
  }
}

describe('ChatController', () => {
  let host: TestHost;

  beforeEach(() => {
    clearSessionId();
    sendChatMessageMock.mockReset();
    host = new TestHost();
  });

  afterEach(() => {
    host.disconnect();
    clearSessionId();
  });

  it('adds user and agent messages and saves sessionId on first send', async () => {
    sendChatMessageMock.mockResolvedValue({
      reply: 'Respuesta del agente',
      sessionId: 'session-1',
    });

    const chat = new ChatController(host);
    await chat.sendMessage('Hola');

    expect(chat.messages).toHaveLength(2);
    expect(chat.messages[0]).toMatchObject({ role: 'user', content: 'Hola' });
    expect(chat.messages[1]).toMatchObject({
      role: 'agent',
      content: 'Respuesta del agente',
    });
    expect(chat.sessionId).toBe('session-1');
    expect(getSessionId()).toBe('session-1');
    expect(sendChatMessageMock).toHaveBeenCalledWith(
      { prompt: 'Hola' },
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it('sends previous sessionId on second message', async () => {
    sendChatMessageMock
      .mockResolvedValueOnce({ reply: 'Uno', sessionId: 'session-1' })
      .mockResolvedValueOnce({ reply: 'Dos', sessionId: 'session-1' });

    const chat = new ChatController(host);
    await chat.sendMessage('Primero');
    await chat.sendMessage('Segundo');

    expect(sendChatMessageMock).toHaveBeenNthCalledWith(
      2,
      { prompt: 'Segundo', sessionId: 'session-1' },
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it('sets isLoading during request and ignores empty/concurrent sends', async () => {
    let resolveRequest!: (value: { reply: string; sessionId: string }) => void;
    sendChatMessageMock.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve;
        }),
    );

    const chat = new ChatController(host);
    const firstSend = chat.sendMessage('Pendiente');

    expect(chat.isLoading).toBe(true);

    await chat.sendMessage('   ');
    await chat.sendMessage('Concurrente');
    expect(sendChatMessageMock).toHaveBeenCalledTimes(1);

    resolveRequest({ reply: 'Listo', sessionId: 's-1' });
    await firstSend;

    expect(chat.isLoading).toBe(false);
    expect(chat.messages).toHaveLength(2);
  });

  it('keeps user message on error and retry resends without duplicating', async () => {
    sendChatMessageMock
      .mockRejectedValueOnce(new ApiError('down', 'network'))
      .mockResolvedValueOnce({ reply: 'Recuperado', sessionId: 'session-r' });

    const chat = new ChatController(host);
    await chat.sendMessage('Reintenta esto');

    expect(chat.messages).toHaveLength(1);
    expect(chat.messages[0]?.role).toBe('user');
    expect(chat.error).toContain('conectar');

    await chat.retry();

    expect(chat.error).toBeNull();
    expect(chat.messages).toHaveLength(2);
    expect(chat.messages.filter((m) => m.role === 'user')).toHaveLength(1);
    expect(chat.messages[1]?.content).toBe('Recuperado');
  });

  it('resetConversation clears messages, error and sessionId', async () => {
    saveSessionId('existing');
    sendChatMessageMock.mockRejectedValueOnce(new ApiError('fail', 'http', 500));

    const chat = new ChatController(host);
    expect(chat.sessionId).toBe('existing');

    await chat.sendMessage('Falla');
    expect(chat.error).not.toBeNull();

    chat.resetConversation();

    expect(chat.messages).toEqual([]);
    expect(chat.error).toBeNull();
    expect(chat.sessionId).toBeNull();
    expect(getSessionId()).toBeNull();
  });

  it('initializes sessionId from sessionStorage', () => {
    saveSessionId('persisted-id');
    const chat = new ChatController(host);
    expect(chat.sessionId).toBe('persisted-id');
  });

  it('regenerate removes last agent message and resends last user prompt', async () => {
    sendChatMessageMock
      .mockResolvedValueOnce({ reply: 'Primera respuesta', sessionId: 'session-1' })
      .mockResolvedValueOnce({ reply: 'Regenerada', sessionId: 'session-1' });

    const chat = new ChatController(host);
    await chat.sendMessage('Prompt original');
    expect(chat.messages).toHaveLength(2);

    await chat.regenerate();

    expect(chat.messages).toHaveLength(2);
    expect(chat.messages[0]?.content).toBe('Prompt original');
    expect(chat.messages[1]?.content).toBe('Regenerada');
    expect(sendChatMessageMock).toHaveBeenLastCalledWith(
      { prompt: 'Prompt original', sessionId: 'session-1' },
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it('dismissError clears the error banner state', async () => {
    sendChatMessageMock.mockRejectedValueOnce(new ApiError('fail', 'http', 400));

    const chat = new ChatController(host);
    await chat.sendMessage('Error');
    expect(chat.error).not.toBeNull();

    chat.dismissError();
    expect(chat.error).toBeNull();
  });
});
