import { createContext, useContext } from 'react';
import type { Services } from '../services';

const ServicesContext = createContext<Services | null>(null);

/** Makes the services available to every hook below it. Set up once, in App. */
export const ServicesProvider = ServicesContext.Provider;

export function useServices(): Services {
  const services = useContext(ServicesContext);
  if (services === null) throw new Error('useServices() needs a <ServicesProvider> above it.');
  return services;
}
