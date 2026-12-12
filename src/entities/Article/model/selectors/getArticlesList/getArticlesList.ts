import type { StateSchema } from "@/app/providers/StoreProvider";
import type { Article } from "../../types/article";

// Стабильная ссылка для состояния без данных: useSelector сравнивает
// результат по ссылке, и новый [] на каждый вызов вызывает лишние рендеры.
const EMPTY_ARTICLES: Article[] = [];

export const getArticlesList = (state: StateSchema) => state.article?.list ?? EMPTY_ARTICLES;
