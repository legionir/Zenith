import { mount } from 'svelte';
import { createTicketsBackend } from '../../shared/mock-api.js';
import App from './App.svelte';

const backend = createTicketsBackend({ latency: 60 });
backend.server.listen();

mount(App, { target: document.getElementById('root') });
