import { createSlice } from "@reduxjs/toolkit";
import {
  ARTICLE_DETAILS_ERROR,
  fetchArticleById,
} from "../services/fetchArticleById/fetchArticleById";
import {
  ARTICLES_LIST_ERROR,
  fetchArticlesList,
} from "../services/fetchArticlesList/fetchArticlesList";
import type { ArticleSchema } from "../types/article";

export const articleInitialState: ArticleSchema = {
  list: [],
  listIsLoading: false,
  detailsIsLoading: false,
};

export const articleSlice = createSlice({
  name: "article",
  initialState: articleInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchArticlesList.pending, (state) => {
        state.listIsLoading = true;
        delete state.listError;
      })
      .addCase(fetchArticlesList.fulfilled, (state, action) => {
        state.listIsLoading = false;
        state.list = action.payload;
      })
      .addCase(fetchArticlesList.rejected, (state, action) => {
        state.listIsLoading = false;
        state.listError = action.payload ?? ARTICLES_LIST_ERROR;
      })
      .addCase(fetchArticleById.pending, (state) => {
        state.detailsIsLoading = true;
        delete state.detailsError;
      })
      .addCase(fetchArticleById.fulfilled, (state, action) => {
        state.detailsIsLoading = false;
        state.details = action.payload;
      })
      .addCase(fetchArticleById.rejected, (state, action) => {
        state.detailsIsLoading = false;
        delete state.details;
        state.detailsError = action.payload ?? ARTICLE_DETAILS_ERROR;
      });
  },
});

export const { reducer: articleReducer } = articleSlice;
