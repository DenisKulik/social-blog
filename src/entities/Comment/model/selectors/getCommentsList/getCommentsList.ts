import type { StateSchema } from "@/app/providers/StoreProvider";
import type { ArticleComment } from "../../types/comment";

export const getCommentsList = (state: StateSchema): ArticleComment[] => state.comment.list;
