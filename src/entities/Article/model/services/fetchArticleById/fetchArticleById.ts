import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL, getAuthHeaders } from "@/shared/api";
import type { Article } from "../../types/article";

export const ARTICLE_DETAILS_ERROR = "Не удалось загрузить статью";
export const ARTICLE_NOT_FOUND = "Статья не найдена";

export const fetchArticleById = createAsyncThunk<Article, string, { rejectValue: string }>(
  "article/fetchArticleById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/articles/${id}`, { headers: getAuthHeaders() });

      if (response.status === 404) {
        return rejectWithValue(ARTICLE_NOT_FOUND);
      }

      if (!response.ok) {
        return rejectWithValue(ARTICLE_DETAILS_ERROR);
      }

      return (await response.json()) as Article;
    } catch {
      return rejectWithValue(ARTICLE_DETAILS_ERROR);
    }
  },
);
