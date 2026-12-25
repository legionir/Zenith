import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ZenithProvider } from '../provider';
import { PortalApp } from './PortalApp';
import './styles.css';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Missing #root element');

createRoot(rootEl).render(
  <StrictMode>
    <ZenithProvider config={{ theme: 'dark', rtl: true, locale: 'fa-IR' }}>
      <PortalApp />
    </ZenithProvider>
  </StrictMode>,
);
