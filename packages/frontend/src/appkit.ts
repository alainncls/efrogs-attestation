import {
  initialWagmiConfig,
  networks,
  projectId,
  transports,
} from './wagmiConfig.ts';
import LineaMainnetIcon from './assets/linea-mainnet.svg';
import LineaSepoliaIcon from './assets/linea-sepolia.svg';
import type { AppKit } from '@reown/appkit/react';
import type { Config } from 'wagmi';

const metadata = {
  name: 'eFrogs Attestation',
  description: 'Issue attestation of eFrogs ownership',
  url: 'https://alainnicolas.fr/efrogs/',
  icons: ['https://alainnicolas.fr/efrogs/favicon.jpg'],
};

let appKitInitialization: Promise<AppKit> | undefined;

let activeConfig: Config = initialWagmiConfig;
const configListeners = new Set<() => void>();

export const getWalletConfig = () => activeConfig;
export const subscribeWalletConfig = (listener: () => void) => {
  configListeners.add(listener);
  return () => {
    configListeners.delete(listener);
  };
};

export function hasStoredWalletConnection() {
  try {
    // AppKit owns reconnection. Only bootstrap its SDK eagerly for a returning wallet,
    // never for a first visit or a user who disconnected.
    const raw = localStorage.getItem('wagmi.store');
    if (!raw) return false;
    const stored = JSON.parse(raw) as {
      state?: { connections?: { value?: unknown } };
    } | null;
    const entries = stored?.state?.connections?.value;
    return Array.isArray(entries) && entries.length > 0;
  } catch {
    return false;
  }
}

export const initializeAppKit = () => {
  appKitInitialization ??= Promise.all([
    import('@reown/appkit/react'),
    import('./evmWagmiAdapter.ts'),
  ])
    .then(([{ createAppKit }, { EvmWagmiAdapter }]) => {
      const wagmiAdapter = new EvmWagmiAdapter({
        networks,
        projectId,
        transports,
        // This adapter is created in the browser after the wallet is requested.
        // Enable discovery during initialization so AppKit sees EIP-6963 wallets.
        ssr: false,
      });
      const appKit = createAppKit({
        adapters: [wagmiAdapter],
        networks,
        defaultNetwork: networks[0],
        projectId,
        metadata,
        features: {
          analytics: false,
          email: false,
          socials: false,
          swaps: false,
          onramp: false,
          history: false,
        },
        coinbasePreference: 'eoaOnly',
        themeMode: 'dark',
        themeVariables: {
          '--w3m-font-family':
            'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
          '--w3m-accent': '#CB7763',
        },
        chainImages: {
          59144: LineaMainnetIcon,
          59141: LineaSepoliaIcon,
        },
      });
      activeConfig = wagmiAdapter.wagmiConfig;
      configListeners.forEach((listener) => {
        listener();
      });
      return appKit;
    })
    .catch((error: unknown) => {
      appKitInitialization = undefined;
      throw error;
    });

  return appKitInitialization;
};
