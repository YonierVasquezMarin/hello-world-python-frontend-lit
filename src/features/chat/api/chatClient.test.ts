import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { env } from '@/config/env';
import { ApiError } from '@/shared/lib/http';
import { getErrorMessage, sendChatMessage } from './chatClient';

describe('sendChatMessage', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('sends POST with JSON body without sessionId on first call', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ reply: 'Hola', sessionId: 'session-1' }),
    });

    await sendChatMessage({ prompt: '¿Necesito VISA?' });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`${env.apiBaseUrl}/api/v1/chat`);
    expect(options.method).toBe('POST');
    expect(options.headers).toMatchObject({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });
    expect(JSON.parse(options.body as string)).toEqual({ prompt: '¿Necesito VISA?' });
    expect(JSON.parse(options.body as string)).not.toHaveProperty('sessionId');
  });

  it('includes sessionId when provided', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ reply: 'OK', sessionId: 'session-1' }),
    });

    await sendChatMessage({ prompt: 'Segundo', sessionId: 'session-1' });

    const [, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(JSON.parse(options.body as string)).toEqual({
      prompt: 'Segundo',
      sessionId: 'session-1',
    });
  });

  it('returns reply and sessionId on 200', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ reply: 'Depende…', sessionId: 'abc-123' }),
    });

    await expect(sendChatMessage({ prompt: 'hola' })).resolves.toEqual({
      reply: 'Depende…',
      sessionId: 'abc-123',
    });
  });

  it('throws ApiError http with status on 500', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ message: 'boom' }),
    });

    await expect(sendChatMessage({ prompt: 'hola' })).rejects.toMatchObject({
      name: 'ApiError',
      kind: 'http',
      status: 500,
    });
  });

  it('throws ApiError http with status on 400', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({ error: 'bad request' }),
    });

    await expect(sendChatMessage({ prompt: 'hola' })).rejects.toMatchObject({
      name: 'ApiError',
      kind: 'http',
      status: 400,
    });
  });

  it('throws ApiError network when fetch rejects', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(sendChatMessage({ prompt: 'hola' })).rejects.toMatchObject({
      name: 'ApiError',
      kind: 'network',
    });
  });

  it('throws ApiError parse when response shape is invalid', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ reply: 42, sessionId: null }),
    });

    await expect(sendChatMessage({ prompt: 'hola' })).rejects.toMatchObject({
      name: 'ApiError',
      kind: 'parse',
    });
  });

  it('respects AbortSignal and throws aborted', async () => {
    const controller = new AbortController();
    fetchMock.mockImplementation((_url: string, init?: RequestInit) => {
      return new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          reject(new DOMException('Aborted', 'AbortError'));
        });
      });
    });

    const pending = sendChatMessage({ prompt: 'hola' }, { signal: controller.signal });
    controller.abort();

    await expect(pending).rejects.toMatchObject({
      name: 'ApiError',
      kind: 'aborted',
    });
  });
});

describe('getErrorMessage', () => {
  it('maps network, timeout, 5xx and 4xx to Spanish messages', () => {
    expect(getErrorMessage(new ApiError('n', 'network'))).toContain('conectar');
    expect(getErrorMessage(new ApiError('t', 'timeout'))).toContain('tardó');
    expect(getErrorMessage(new ApiError('s', 'http', 503))).toContain('no está disponible');
    expect(getErrorMessage(new ApiError('c', 'http', 400))).toContain('No se pudo procesar');
  });
});
