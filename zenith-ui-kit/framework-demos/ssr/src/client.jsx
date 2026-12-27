import { hydrateRoot } from 'react-dom/client';
import { createTicketsBackend } from '../../shared/mock-api.js';
import App from './App.jsx';

// The in-browser mock API handles every interaction after hydration.
const backend = createTicketsBackend({ latency: 60 });
backend.server.listen();

hydrateRoot(document.getElementById('root'), <App initial={window.__INITIAL_DATA__} />);
