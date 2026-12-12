import type { StateSchema } from "@/app/providers/StoreProvider";

export const getArticlesListError = (state: StateSchema) => state.article?.listError;
