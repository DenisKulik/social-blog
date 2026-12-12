import type { StateSchema } from "@/app/providers/StoreProvider";

export const getArticleDetailsError = (state: StateSchema) => state.article?.detailsError;
