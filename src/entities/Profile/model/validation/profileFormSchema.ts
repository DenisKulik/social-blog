import { z } from "zod";
import { COUNTRY_CODES } from "@/entities/Country";
import { CURRENCY_CODES } from "@/entities/Currency";

export const profileFormSchema = z.object({
  first: z
    .string()
    .trim()
    .min(2, "Имя должно содержать минимум 2 символа")
    .max(50, "Имя не должно превышать 50 символов"),
  lastname: z
    .string()
    .trim()
    .min(2, "Фамилия должна содержать минимум 2 символа")
    .max(50, "Фамилия не должна превышать 50 символов"),
  username: z
    .string()
    .trim()
    .min(3, "Имя пользователя должно содержать минимум 3 символа")
    .max(20, "Имя пользователя не должно превышать 20 символов")
    .regex(/^[a-zA-Z0-9_]+$/, "Имя пользователя может содержать латинские буквы, цифры и _"),
  age: z
    .number("Укажите возраст")
    .int("Возраст должен быть целым числом")
    .min(1, "Возраст должен быть не меньше 1")
    .max(120, "Возраст должен быть не больше 120"),
  country: z.enum(COUNTRY_CODES, "Выберите страну"),
  currency: z.enum(CURRENCY_CODES, "Выберите валюту"),
  avatar: z.url("Введите корректную ссылку на аватар"),
});

export type ProfileFormValues = z.infer<typeof profileFormSchema>;
