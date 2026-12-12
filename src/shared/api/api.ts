import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";

export const API_URL = __API_URL__;

/**
 * json-server в json-server/index.js защищает все маршруты, кроме /login
 * и публичного чтения статей, комментариев и авторов, проверкой заголовка
 * authorization. Для публичного контента заголовок не обязателен.
 */
export const getAuthHeaders = (): Record<string, string> => {
  const storedUser = localStorage.getItem(USER_LOCALSTORAGE_KEY);

  if (!storedUser) {
    return {};
  }

  try {
    const { username } = JSON.parse(storedUser) as { username?: string };

    return username ? { authorization: username } : {};
  } catch {
    return {};
  }
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: API_URL }),
  endpoints: () => ({}),
});
