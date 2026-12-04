import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  // Vite forces `/` for SSR builds; the prerendered HTML must use the client's relative base.
  define: isSsrBuild ? { 'import.meta.env.BASE_URL': '"./"' } : {},
  plugins: [react()],
  build: {
    modulePreload: {
      // The HTML preloads no chunk: about 30 wallet chunks took the bandwidth of the backdrop.
      resolveDependencies: (_, deps, { hostType }) =>
        hostType === 'html' ? [] : deps,
    },
  },
}));
