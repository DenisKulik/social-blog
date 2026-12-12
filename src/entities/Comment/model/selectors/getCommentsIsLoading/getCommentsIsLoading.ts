import type { StateSchema } from "@/app/providers/StoreProvider";

export const getCommentsIsLoading = (state: StateSchema): boolean => state.comment.listIsLoading;
