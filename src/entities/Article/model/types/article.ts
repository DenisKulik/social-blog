export interface Article {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  createdAt: string;
  views: number;
  authorId: string;
  tags: string[];
  content: string[];
}

export interface ArticleSchema {
  list: Article[];
  listIsLoading: boolean;
  listError?: string;
  details?: Article;
  detailsIsLoading: boolean;
  detailsError?: string;
}
