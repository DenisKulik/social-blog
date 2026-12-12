import type { StateSchema } from "@/app/providers/StoreProvider";

export const getArticleDetails = (state: StateSchema) => state.article?.details;
