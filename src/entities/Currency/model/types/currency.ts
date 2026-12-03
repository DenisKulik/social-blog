export const CURRENCY_CODES = ["RUB", "USD", "EUR", "GBP", "CNY"] as const;

export type CurrencyCode = (typeof CURRENCY_CODES)[number];

export interface Currency {
  code: CurrencyCode;
  name: string;
  symbol: string;
}
