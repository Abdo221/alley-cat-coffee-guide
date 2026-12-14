import { ServicesProvider } from '../hooks/useServices';
import { SessionProvider } from '../hooks/useSession';
import type { Services } from '../services';
import { Router } from '../views/Router';

export function App({ services }: { services: Services }) {
  return (
    <ServicesProvider value={services}>
      <SessionProvider>
        <Router />
      </SessionProvider>
    </ServicesProvider>
  );
}
