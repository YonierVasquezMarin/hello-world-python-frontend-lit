import { afterEach, describe, expect, it, vi } from 'vitest';
import { clearSessionId, getSessionId, saveSessionId } from './sessionStorage';

const KEY = 'hwpf.sessionId';

describe('sessionStorage helpers', () => {
  afterEach(() => {
    window.sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('saves, reads and clears sessionId', () => {
    expect(getSessionId()).toBeNull();

    saveSessionId('abc-123');
    expect(window.sessionStorage.getItem(KEY)).toBe('abc-123');
    expect(getSessionId()).toBe('abc-123');

    clearSessionId();
    expect(window.sessionStorage.getItem(KEY)).toBeNull();
    expect(getSessionId()).toBeNull();
  });

  it('returns null and swallows errors when storage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new Error('blocked');
    });

    expect(getSessionId()).toBeNull();
    expect(() => saveSessionId('x')).not.toThrow();
    expect(() => clearSessionId()).not.toThrow();
  });
});
