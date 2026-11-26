import { english } from './en';
import { portuguese } from './pt-BR';
import type { Locale, SiteContent } from './types';

export const contentByLocale: Record<Locale, SiteContent> = {
    'pt-BR': portuguese,
    en: english,
};

export const pathByLocale: Record<Locale, string> = {
    'pt-BR': '/',
    en: '/en/',
};
