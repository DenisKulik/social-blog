import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL, getAuthHeaders } from "@/shared/api";
import type { ArticleComment } from "../../types/comment";

export const COMMENTS_LIST_ERROR = "Не удалось загрузить комментарии";

export const fetchCommentsByArticleId = createAsyncThunk<
  ArticleComment[],
  string,
  { rejectValue: string }
>("comment/fetchCommentsByArticleId", async (articleId, { rejectWithValue }) => {
  try {
    const response = await fetch(`${API_URL}/comments?articleId=${encodeURIComponent(articleId)}`, {
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      return rejectWithValue(COMMENTS_LIST_ERROR);
    }

    const comments = (await response.json()) as ArticleComment[];

    // Свежие комментарии показываем первыми.
    return comments.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  } catch {
    return rejectWithValue(COMMENTS_LIST_ERROR);
  }
});
