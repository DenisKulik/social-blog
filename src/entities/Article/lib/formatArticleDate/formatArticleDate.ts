const DEFAULT_LOCALE = "ru-RU";

/**
 * Форматирует ISO-дату статьи для текущего языка интерфейса.
 * Если дата некорректна, возвращает исходную строку, чтобы не терять данные.
 */
export const formatArticleDate = (date: string, locale: string = DEFAULT_LOCALE): string => {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
};
