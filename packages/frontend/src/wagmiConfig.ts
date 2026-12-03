import { linea, lineaSepolia, mainnet } from 'wagmi/chains';
import type { AppKitNetwork } from '@reown/appkit/networks';
import { EvmWagmiAdapter } from './evmWagmiAdapter.ts';
import { http } from 'viem';

const walletConnectProjectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;
const infuraApiKey = import.meta.env.VITE_INFURA_API_KEY;

if (!walletConnectProjectId) {
  throw new Error('Missing VITE_WALLETCONNECT_PROJECT_ID environment variable');
}

if (!infuraApiKey) {
  throw new Error('Missing VITE_INFURA_API_KEY environment variable');
}

export const projectId = walletConnectProjectId;

export const networks: [AppKitNetwork, ...AppKitNetwork[]] = [
  linea,
  lineaSepolia,
  mainnet,
];

export const wagmiAdapter = new EvmWagmiAdapter({
  networks,
  projectId,
  // Restore the stored connection after hydration, so the first render matches the prerendered HTML.
  ssr: true,
  transports: {
    [linea.id]: http(`https://linea-mainnet.infura.io/v3/${infuraApiKey}`, {
      timeout: 10_000,
      retryCount: 3,
      retryDelay: 1_000,
    }),
    [lineaSepolia.id]: http(
      `https://linea-sepolia.infura.io/v3/${infuraApiKey}`,
      {
        timeout: 10_000,
        retryCount: 3,
        retryDelay: 1_000,
      },
    ),
    [mainnet.id]: http(`https://mainnet.infura.io/v3/${infuraApiKey}`, {
      timeout: 10_000,
      retryCount: 3,
      retryDelay: 1_000,
    }),
  },
});
