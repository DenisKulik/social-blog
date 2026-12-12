import type { User } from "../../model/types/user";

/**
 * Имя пользователя для отображения: сначала полное имя, затем логин.
 * Fallback нужен, пока список пользователей ещё не загрузился.
 */
export const getUserDisplayName = (user?: User, fallback = ""): string =>
  user?.name ?? user?.username ?? fallback;
