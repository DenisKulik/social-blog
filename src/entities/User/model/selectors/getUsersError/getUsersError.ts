import type { StateSchema } from "@/app/providers/StoreProvider";

export const getUsersError = (state: StateSchema): string | undefined => state.user.usersError;
