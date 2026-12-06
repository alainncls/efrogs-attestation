import { useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { initialWagmiConfig } from './wagmiConfig.ts';
import {
  getWalletConfig,
  hasStoredWalletConnection,
  initializeAppKit,
  subscribeWalletConfig,
} from './appkit.ts';

const queryClient = new QueryClient();

export function AppKitProvider({ children }: { children: ReactNode }) {
  const config = useSyncExternalStore(
    subscribeWalletConfig,
    getWalletConfig,
    () => initialWagmiConfig,
  );

  useEffect(() => {
    if (hasStoredWalletConnection()) {
      // A stale session must not prevent a manual connection.
      void initializeAppKit().catch(() => undefined);
    }
  }, []);

  return (
    <WagmiProvider config={config} reconnectOnMount={false}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
