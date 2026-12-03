export const COUNTRY_CODES = ["RU", "US", "DE", "FR", "CN", "GB", "JP", "BR"] as const;

export type CountryCode = (typeof COUNTRY_CODES)[number];

export interface Country {
  code: CountryCode;
  name: string;
}
