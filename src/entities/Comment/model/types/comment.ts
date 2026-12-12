export interface ArticleComment {
  id: string;
  articleId: string;
  authorId: string;
  text: string;
  createdAt: string;
}

export interface CommentSchema {
  list: ArticleComment[];
  listIsLoading: boolean;
  listError?: string;
}
