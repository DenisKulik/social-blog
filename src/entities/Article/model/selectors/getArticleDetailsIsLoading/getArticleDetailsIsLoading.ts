import type { StateSchema } from "@/app/providers/StoreProvider";

export const getArticleDetailsIsLoading = (state: StateSchema) =>
  state.article?.detailsIsLoading ?? false;
