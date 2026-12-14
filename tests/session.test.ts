import { describe, expect, it } from 'vitest';
import type { AppConfig } from '../src/model/config';
import { createSessionService, tableNumberFrom } from '../src/services/sessionService';

const config: AppConfig = {
  cafeName: 'Alley Cat',
  currency: 'EUR',
  defaultLanguage: 'en',
  languages: [
    { code: 'en', label: 'English', locale: 'en-NL', direction: 'ltr' },
    { code: 'ar', label: 'العربية', locale: 'ar-EG', direction: 'rtl' },
  ],
  dataBaseUrl: './data',
  tableQueryParam: 'table',
  languageQueryParam: 'lang',
};

describe('the session', () => {
  const sessions = createSessionService(config);

  it('reads the table and the language from the QR code’s address', () => {
    const session = sessions.sessionFrom('?table=7&lang=ar');
    expect(session.table).toBe(7);
    expect(session.language.direction).toBe('rtl');
  });

  it('falls back to the default language when the café does not offer the one asked for', () => {
    expect(sessions.sessionFrom('?lang=fr').language.code).toBe('en');
  });

  it('switches language and keeps the table', () => {
    expect(sessions.searchWithLanguage('?table=7', 'ar')).toBe('?table=7&lang=ar');
  });

  it.each([
    ['7', 7],
    [' 12 ', 12],
    ['0', null],
    ['-3', null],
    ['seven', null],
    [null, null],
  ])('reads table %j as %j', (value, table) => {
    expect(tableNumberFrom(value)).toBe(table);
  });
});
