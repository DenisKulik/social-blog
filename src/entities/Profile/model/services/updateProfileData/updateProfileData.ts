import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL, getAuthHeaders } from "@/shared/api";
import type { Profile } from "../../types/profile";

export const PROFILE_SAVE_ERROR = "Не удалось сохранить профиль";

export const updateProfileData = createAsyncThunk<Profile, Profile, { rejectValue: string }>(
  "profile/updateProfileData",
  async (profile, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        return rejectWithValue(PROFILE_SAVE_ERROR);
      }

      return (await response.json()) as Profile;
    } catch {
      return rejectWithValue(PROFILE_SAVE_ERROR);
    }
  },
);
