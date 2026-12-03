import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { AppKitProvider } from './AppKitProvider.tsx';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

const app = (
  <React.StrictMode>
    <AppKitProvider>
      <App />
    </AppKitProvider>
  </React.StrictMode>
);

// The build prerenders the disconnected UI; the dev server serves an empty root.
if (rootElement.firstElementChild) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}

if (import.meta.env.PROD && location.hostname !== 'alainnicolas.fr') {
  void import('./insights.ts').then(({ scheduleInsights }) => {
    scheduleInsights();
  });
}
