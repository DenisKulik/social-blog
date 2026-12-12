import type { StateSchema } from "@/app/providers/StoreProvider";

export const getUsersIsLoading = (state: StateSchema): boolean =>
  state.user.usersIsLoading === true;
