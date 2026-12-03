import type { CountryCode } from "@/entities/Country";
import type { CurrencyCode } from "@/entities/Currency";

export interface Profile {
  first: string;
  lastname: string;
  age: number;
  currency: CurrencyCode;
  country: CountryCode;
  username: string;
  avatar: string;
}

export interface ProfileSchema {
  data?: Profile;
  isLoading: boolean;
  isSaving?: boolean;
  error?: string;
}
