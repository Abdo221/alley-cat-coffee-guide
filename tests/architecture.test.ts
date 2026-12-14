import { readFileSync, readdirSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

/*
 * Keeps the layers apart: views → hooks → services → repositories → model.
 * Each layer may use itself and the layers named below it here, and nothing else.
 * The app folder (and main.tsx) is the composition root: it is the one place that may use them all.
 */

type Layer = 'views' | 'hooks' | 'services' | 'repositories' | 'model';

interface Rule {
  layers: Layer[];
  /** Layers this one may only name types from, never call. */
  typesFrom?: Layer[];
  packages: string[];
}

const RULES: Record<Layer, Rule> = {
  views: { layers: ['hooks'], packages: ['react'] },
  hooks: { layers: ['services', 'model'], packages: ['react'] },
  services: { layers: ['model'], typesFrom: ['repositories'], packages: [] },
  repositories: { layers: ['model'], packages: ['zod'] },
  model: { layers: [], packages: [] },
};

const SRC = fileURLToPath(new URL('../src/', import.meta.url));

describe('the layers', () => {
  it.each(Object.keys(RULES) as Layer[])('%s use only what they are allowed to', (layer) => {
    const breaches = filesIn(resolve(SRC, layer)).flatMap((file) =>
      importsOf(file)
        .filter((imported) => !isAllowed(layer, imported))
        .map((imported) => `${relative(SRC, file)} → ${imported.target}`),
    );

    expect(breaches).toEqual([]);
  });

  it('read data only through the repositories', () => {
    const fetching = filesIn(SRC)
      .filter((file) => !file.startsWith(resolve(SRC, 'repositories')))
      .filter((file) => /\bfetch\(/.test(readFileSync(file, 'utf8')))
      .map((file) => relative(SRC, file));

    expect(fetching).toEqual([]);
  });
});

interface Import {
  /** A layer such as "services", a package such as "react", or "outside src". */
  target: string;
  isPackage: boolean;
  typesOnly: boolean;
}

function isAllowed(layer: Layer, imported: Import): boolean {
  const rule = RULES[layer];
  if (imported.isPackage) return rule.packages.includes(imported.target);
  if (imported.target === layer) return true;
  if (rule.layers.includes(imported.target as Layer)) return true;
  return imported.typesOnly && (rule.typesFrom ?? []).includes(imported.target as Layer);
}

/** The import and export-from statements of one file, with what each one reaches. */
function importsOf(file: string): Import[] {
  const statements = readFileSync(file, 'utf8').matchAll(
    /^\s*(?:import|export)\s+(type\s+)?(?:[\w*{}\s,$]+?\s+from\s+)?'([^']+)'/gm,
  );

  return [...statements].map(([, typeKeyword, specifier = '']) => ({
    ...targetOf(file, specifier),
    typesOnly: typeKeyword !== undefined,
  }));
}

function targetOf(file: string, specifier: string): { target: string; isPackage: boolean } {
  if (!specifier.startsWith('.')) {
    return { target: packageName(specifier), isPackage: true };
  }
  const path = relative(SRC, resolve(dirname(file), specifier));
  return { target: path.startsWith('..') ? 'outside src' : (path.split(sep)[0] ?? ''), isPackage: false };
}

/** "react-dom/client" → "react-dom", "@scope/name/sub" → "@scope/name". */
function packageName(specifier: string): string {
  const parts = specifier.split('/');
  return (specifier.startsWith('@') ? parts.slice(0, 2) : parts.slice(0, 1)).join('/');
}

function filesIn(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(folder, entry.name);
    if (entry.isDirectory()) return filesIn(path);
    return /\.tsx?$/.test(entry.name) ? [path] : [];
  });
}
