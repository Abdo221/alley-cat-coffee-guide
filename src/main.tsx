import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { createServices } from './app/createServices';
import { BootFailure } from './views/screens/BootFailure';
import './views/styles/base.css';

async function start(): Promise<void> {
  const root = createRoot(document.getElementById('root')!);
  try {
    const services = await createServices();
    root.render(<App services={services} />);
  } catch (error) {
    root.render(<BootFailure error={error} />);
  }
}

void start();
