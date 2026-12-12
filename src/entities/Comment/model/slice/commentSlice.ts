import { createSlice } from "@reduxjs/toolkit";
import {
  COMMENTS_LIST_ERROR,
  fetchCommentsByArticleId,
} from "../services/fetchCommentsByArticleId/fetchCommentsByArticleId";
import type { CommentSchema } from "../types/comment";

export const commentInitialState: CommentSchema = {
  list: [],
  listIsLoading: false,
};

export const commentSlice = createSlice({
  name: "comment",
  initialState: commentInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommentsByArticleId.pending, (state) => {
        // Сбрасываем список, чтобы при переходе между статьями
        // не мигали комментарии предыдущей.
        state.list = [];
        state.listIsLoading = true;
        delete state.listError;
      })
      .addCase(fetchCommentsByArticleId.fulfilled, (state, action) => {
        state.listIsLoading = false;
        state.list = action.payload;
      })
      .addCase(fetchCommentsByArticleId.rejected, (state, action) => {
        state.listIsLoading = false;
        state.list = [];
        state.listError = action.payload ?? COMMENTS_LIST_ERROR;
      });
  },
});

export const { reducer: commentReducer } = commentSlice;
