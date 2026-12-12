import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL, getAuthHeaders } from "@/shared/api";
import type { Article } from "../../types/article";

export const ARTICLES_LIST_ERROR = "Не удалось загрузить список статей";

export const fetchArticlesList = createAsyncThunk<Article[], void, { rejectValue: string }>(
  "article/fetchArticlesList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/articles`, { headers: getAuthHeaders() });

      if (!response.ok) {
        return rejectWithValue(ARTICLES_LIST_ERROR);
      }

      return (await response.json()) as Article[];
    } catch {
      return rejectWithValue(ARTICLES_LIST_ERROR);
    }
  },
);
