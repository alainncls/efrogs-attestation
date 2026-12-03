import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { AppKitProvider } from './AppKitProvider.tsx';

const ROOT_PLACEHOLDER = '<!--app-html-->';

export const prerender = (template: string) => {
  if (!template.includes(ROOT_PLACEHOLDER)) {
    throw new Error(`Missing ${ROOT_PLACEHOLDER} in index.html`);
  }
  return template.replace(
    ROOT_PLACEHOLDER,
    renderToString(
      <StrictMode>
        <AppKitProvider>
          <App />
        </AppKitProvider>
      </StrictMode>,
    ),
  );
};
