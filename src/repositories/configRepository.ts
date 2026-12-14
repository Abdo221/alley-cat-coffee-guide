import type { AppConfig } from '../model/config';
import type { JsonSource } from './jsonSource';
import { loadOnce } from './loadOnce';
import { readFile } from './readFile';
import { appConfigSchema } from './schemas/configSchema';

const CONFIG_FILE = 'app.json';

export interface ConfigRepository {
  getConfig(): Promise<AppConfig>;
}

export function createConfigRepository(source: JsonSource): ConfigRepository {
  return {
    getConfig: loadOnce(() => readFile(source, appConfigSchema, CONFIG_FILE)),
  };
}
