import type { StateSchema } from "@/app/providers/StoreProvider";
import type { User } from "../../types/user";

// Стабильная ссылка, чтобы селекторы и эффекты не пересчитывались
// на каждом рендере, пока список пользователей не загружен.
const EMPTY_USERS: User[] = [];

export const getUsersList = (state: StateSchema): User[] => state.user.users ?? EMPTY_USERS;
