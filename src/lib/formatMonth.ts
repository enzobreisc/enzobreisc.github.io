import type { Locale } from '../content/types';

export function formatMonth(date: Date, locale: Locale): string {
    const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
        .format(date)
        .replace('.', '');

    return `${month} ${date.getUTCFullYear()}`;
}
