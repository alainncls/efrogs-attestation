import { expect, it, vi } from 'vitest';
import { getWalletConfig, initializeAppKit } from './appkit.ts';

vi.mock('@reown/appkit/react', () => ({
  createAppKit: vi.fn(() => ({})),
}));

it('discovers a browser wallet when the lazy adapter is initialized', async () => {
  const provider = {
    request: vi.fn().mockResolvedValue('0xe708'),
    on: vi.fn(),
    removeListener: vi.fn(),
  };
  const announceProvider = () =>
    window.dispatchEvent(
      new CustomEvent('eip6963:announceProvider', {
        detail: {
          info: {
            uuid: 'b8887d57-0ce6-4d8c-a7ce-c78bcbc5be8e',
            name: 'MetaMask',
            icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>',
            rdns: 'io.metamask',
          },
          provider,
        },
      }),
    );

  window.addEventListener('eip6963:requestProvider', announceProvider);
  try {
    expect(getWalletConfig().connectors).toHaveLength(0);
    await initializeAppKit();
    expect(getWalletConfig().connectors.map(({ id }) => id)).toContain(
      'io.metamask',
    );
  } finally {
    window.removeEventListener('eip6963:requestProvider', announceProvider);
  }
});
