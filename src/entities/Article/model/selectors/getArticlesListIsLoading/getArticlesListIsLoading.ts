import type { StateSchema } from "@/app/providers/StoreProvider";

export const getArticlesListIsLoading = (state: StateSchema) =>
  state.article?.listIsLoading ?? false;
