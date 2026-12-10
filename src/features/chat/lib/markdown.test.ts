import { describe, expect, it } from 'vitest';
import { renderMarkdown } from './markdown';

describe('renderMarkdown', () => {
  it('renders strong and list items from markdown', () => {
    const html = renderMarkdown('Intro\n\n* **negrita:** texto\n* segundo ítem');
    const container = document.createElement('div');
    container.innerHTML = html;

    expect(container.querySelector('strong')?.textContent).toBe('negrita:');
    expect(container.querySelectorAll('li')).toHaveLength(2);
  });

  it('does not inject script tags, onerror or javascript: URLs', () => {
    const html = renderMarkdown(
      'Hola <script>window.__pwned = true</script>\n\n' +
        '<img src=x onerror="alert(1)">\n\n' +
        '[malo](javascript:alert(1))',
    );
    const container = document.createElement('div');
    container.innerHTML = html;

    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('img')?.getAttribute('onerror')).toBeNull();
    expect(container.querySelector('a')?.getAttribute('href') ?? '').not.toMatch(/^javascript:/i);
    expect((window as Window & { __pwned?: boolean }).__pwned).toBeUndefined();
  });

  it('adds target and rel to links', () => {
    const html = renderMarkdown('[docs](https://example.com)');
    const container = document.createElement('div');
    container.innerHTML = html;

    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('https://example.com');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
