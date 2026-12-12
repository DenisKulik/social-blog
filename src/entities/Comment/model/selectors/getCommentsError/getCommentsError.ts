import type { StateSchema } from "@/app/providers/StoreProvider";

export const getCommentsError = (state: StateSchema): string | undefined => state.comment.listError;
