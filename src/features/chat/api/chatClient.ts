import { env } from '@/config/env';
import type { ChatRequest, ChatResponse } from '@/features/chat/types/chat';
import { ApiError, requestJson } from '@/shared/lib/http';

function isChatResponse(value: unknown): value is ChatResponse {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Partial<ChatResponse>;
  return typeof candidate.reply === 'string' && typeof candidate.sessionId === 'string';
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.kind === 'network') {
      return 'No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.';
    }
    if (error.kind === 'timeout') {
      return 'La respuesta tardó demasiado. Inténtalo de nuevo.';
    }
    if (error.kind === 'http') {
      if (error.status !== undefined && error.status >= 500) {
        return 'El servicio no está disponible en este momento. Inténtalo de nuevo.';
      }
      return 'No se pudo procesar tu mensaje.';
    }
  }

  return 'Ha ocurrido un error inesperado. Inténtalo de nuevo.';
}

export async function sendChatMessage(
  req: ChatRequest,
  opts?: { signal?: AbortSignal },
): Promise<ChatResponse> {
  const baseUrl = env.apiBaseUrl;
  const url = `${baseUrl}/api/v1/chat`;

  const body: ChatRequest = { prompt: req.prompt };
  if (req.sessionId) {
    body.sessionId = req.sessionId;
  }

  const data = await requestJson<unknown>(url, {
    method: 'POST',
    body,
    signal: opts?.signal,
  });

  if (!isChatResponse(data)) {
    throw new ApiError('Invalid chat response shape', 'parse');
  }

  return data;
}
