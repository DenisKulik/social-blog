import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";
import { fetchUsersList, USERS_LIST_ERROR } from "../services/fetchUsersList/fetchUsersList";
import { type User, type UserSchema } from "../types/user";

const initialState: UserSchema = {};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setAuthData: (state, action: PayloadAction<User>) => {
      state.authData = action.payload;
      state.isInitialized = true;
    },
    initAuthData: (state) => {
      const user = localStorage.getItem(USER_LOCALSTORAGE_KEY);
      if (user) {
        state.authData = JSON.parse(user);
      }
      state.isInitialized = true;
    },
    logout: (state) => {
      delete state.authData;
      localStorage.removeItem(USER_LOCALSTORAGE_KEY);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsersList.pending, (state) => {
        state.usersIsLoading = true;
        delete state.usersError;
      })
      .addCase(fetchUsersList.fulfilled, (state, action) => {
        state.usersIsLoading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsersList.rejected, (state, action) => {
        state.usersIsLoading = false;
        state.usersError = action.payload ?? USERS_LIST_ERROR;
      });
  },
});

export const { actions: userActions } = userSlice;
export const { reducer: userReducer } = userSlice;
