import type { StateSchema } from "@/app/providers/StoreProvider";

export const getUserIsInitialized = (state: StateSchema) => state.user.isInitialized === true;
