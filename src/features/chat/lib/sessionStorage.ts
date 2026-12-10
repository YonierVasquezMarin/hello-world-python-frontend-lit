const SESSION_ID_KEY = 'hwpf.sessionId';

export function getSessionId(): string | null {
  try {
    return window.sessionStorage.getItem(SESSION_ID_KEY);
  } catch {
    return null;
  }
}

export function saveSessionId(id: string): void {
  try {
    window.sessionStorage.setItem(SESSION_ID_KEY, id);
  } catch {
    // sessionStorage may be unavailable (private mode, quotas, etc.).
  }
}

export function clearSessionId(): void {
  try {
    window.sessionStorage.removeItem(SESSION_ID_KEY);
  } catch {
    // Ignore storage failures.
  }
}
