import { describe, expect, it } from 'vitest';
import originGuard from '../netlify/edge-functions/origin-guard.ts';

describe('origin crawl policy', () => {
  it.each([
    [undefined, 200, 'noindex'],
    ['alainnicolas.fr', 200, null],
    ['alainnicolas.fr', 404, null],
    [undefined, 404, 'noindex'],
    ['another.example', 200, 'noindex'],
  ] as const)(
    'handles worker %s and status %d',
    async (worker, status, robots) => {
      const request = new Request('https://efrogs.netlify.app/', {
        headers: worker ? { 'CF-Worker': worker } : {},
      });
      const response = await originGuard(request, {
        next: () =>
          Promise.resolve(
            new Response('<h1>eFrogs</h1>', {
              status,
              headers: { 'Content-Type': 'text/html; charset=utf-8' },
            }),
          ),
      });
      expect(response.status).toBe(status);
      expect(response.headers.get('X-Robots-Tag')).toBe(robots);
      expect(response.headers.get('Vary')).toBe('CF-Worker');
      expect(await response.text()).toBe('<h1>eFrogs</h1>');
    },
  );

  it('passes non-HTML assets through unchanged', async () => {
    const asset = new Response('{}', {
      headers: { 'Content-Type': 'application/manifest+json' },
    });
    expect(
      await originGuard(
        new Request('https://efrogs.netlify.app/manifest.webmanifest'),
        {
          next: () => Promise.resolve(asset),
        },
      ),
    ).toBe(asset);
  });
});
