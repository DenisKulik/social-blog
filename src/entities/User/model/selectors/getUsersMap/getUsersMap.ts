import { createSelector } from "@reduxjs/toolkit";
import type { User } from "../../types/user";
import { getUsersList } from "../getUsersList/getUsersList";

export const getUsersMap = createSelector([getUsersList], (users) =>
  users.reduce<Record<string, User>>((acc, user) => {
    acc[user.id] = user;
    return acc;
  }, {}),
);
