import { getInitialData } from './mock-data.js';
import TicketsApp from './TicketsApp.jsx';

// Always render on the server per request (true SSR, not static prerender).
export const dynamic = 'force-dynamic';

export default async function Page() {
  const initial = await getInitialData();
  return <TicketsApp initial={initial} />;
}
