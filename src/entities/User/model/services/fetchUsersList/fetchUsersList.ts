import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL, getAuthHeaders } from "@/shared/api";
import type { User } from "../../types/user";

export const USERS_LIST_ERROR = "Не удалось загрузить авторов";

export const fetchUsersList = createAsyncThunk<User[], void, { rejectValue: string }>(
  "user/fetchUsersList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/users`, { headers: getAuthHeaders() });

      if (!response.ok) {
        return rejectWithValue(USERS_LIST_ERROR);
      }

      return (await response.json()) as User[];
    } catch {
      return rejectWithValue(USERS_LIST_ERROR);
    }
  },
);
