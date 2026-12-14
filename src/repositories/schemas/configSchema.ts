import { z } from 'zod';
import type { AppConfig, LanguageSetting } from '../../model/config';

const languageSchema: z.ZodType<LanguageSetting> = z.object({
  code: z.string().min(2),
  label: z.string().min(1),
  locale: z.string().min(2),
  direction: z.enum(['ltr', 'rtl']),
});

export const appConfigSchema: z.ZodType<AppConfig> = z
  .object({
    cafeName: z.string().min(1),
    currency: z.string().length(3),
    defaultLanguage: z.string().min(2),
    languages: z.array(languageSchema).min(1),
    dataBaseUrl: z.string().min(1),
    tableQueryParam: z.string().min(1),
    languageQueryParam: z.string().min(1),
  })
  .refine((config) => config.languages.some((language) => language.code === config.defaultLanguage), {
    error: 'defaultLanguage must be one of the languages',
    path: ['defaultLanguage'],
  });
