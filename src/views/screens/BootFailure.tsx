import { FailureView } from '../components/Loaded';

/** Shown when the app cannot start at all, for example when the config file is missing. */
export function BootFailure({ error }: { error: unknown }) {
  return <FailureView error={error} />;
}
