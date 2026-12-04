import { act, StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import App from './App.tsx';
import { AppKitProvider } from './AppKitProvider.tsx';
import { prerender } from './entry-server.tsx';
import template from '../index.html?raw';

const prerenderedRoot = () =>
  new DOMParser()
    .parseFromString(prerender(template), 'text/html')
    .getElementById('root');

describe('prerender', () => {
  it('renders the disconnected panel into #root of index.html', () => {
    const root = prerenderedRoot();

    expect(root?.querySelector('h1.panel-title')?.textContent).toBe(
      'Attest your eFrogs',
    );
    expect(root?.querySelector('.panel-status')?.textContent).toBe(
      'Connect a wallet',
    );
    const attest = root?.querySelector<HTMLButtonElement>('.panel .button');
    expect(attest?.textContent).toBe('Attest');
    expect(attest?.disabled).toBe(true);
  });

  it('hydrates without a mismatch', async () => {
    const container = document.createElement('div');
    container.innerHTML = prerenderedRoot()?.innerHTML ?? '';
    const markup = container.innerHTML;
    const consoleError = vi.spyOn(console, 'error');
    const onRecoverableError = vi.fn();

    await act(async () => {
      hydrateRoot(
        container,
        <StrictMode>
          <AppKitProvider>
            <App />
          </AppKitProvider>
        </StrictMode>,
        { onRecoverableError },
      );
      await Promise.resolve();
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    expect(container.innerHTML).toBe(markup);
  });
});
