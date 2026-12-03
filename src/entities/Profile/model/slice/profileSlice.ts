import { createSlice } from "@reduxjs/toolkit";
import { fetchProfileData, PROFILE_ERROR } from "../services/fetchProfileData/fetchProfileData";
import {
  updateProfileData,
  PROFILE_SAVE_ERROR,
} from "../services/updateProfileData/updateProfileData";
import type { ProfileSchema } from "../types/profile";

export const profileInitialState: ProfileSchema = {
  isLoading: false,
  isSaving: false,
};

export const profileSlice = createSlice({
  name: "profile",
  initialState: profileInitialState,
  reducers: {
    clearError: (state) => {
      delete state.error;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfileData.pending, (state) => {
        state.isLoading = true;
        delete state.error;
      })
      .addCase(fetchProfileData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchProfileData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? PROFILE_ERROR;
      })
      .addCase(updateProfileData.pending, (state) => {
        state.isSaving = true;
        delete state.error;
      })
      .addCase(updateProfileData.fulfilled, (state, action) => {
        state.isSaving = false;
        state.data = action.payload;
      })
      .addCase(updateProfileData.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload ?? PROFILE_SAVE_ERROR;
      });
  },
});

export const { actions: profileActions } = profileSlice;
export const { reducer: profileReducer } = profileSlice;
