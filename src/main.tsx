import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@app/app.component';
import '@app/styles/index.scss';

async function enableMocking() {
  if (import.meta.env.DEV) {
    const { worker } = await import('@shared/mocks/browser');
    await worker.start({
      onUnhandledRequest: 'bypass',
      quiet: true
    });
  }
}

await enableMocking();

const root = document.getElementById('root');

if (!root) {
  throw new Error('Root element was not found');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);
