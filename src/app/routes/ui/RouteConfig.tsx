/* eslint-disable react-refresh/only-export-components -- конфиг маршрутов с lazy-компонентами, а не Fast Refresh boundary */
import { lazy } from "react";
import type { RouteProps } from "react-router-dom";
import { AppRoutes } from "@/shared/config";
import NotFoundPage from "@/pages/NotFoundPage";
import { RequireAuth } from "./RequireAuth";

const MainPage = lazy(() => import("@/pages/MainPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));

export const RouteConfig: Record<AppRoutes, RouteProps> = {
  [AppRoutes.MAIN]: {
    path: AppRoutes.MAIN,
    element: <MainPage />,
  },
  [AppRoutes.ABOUT]: {
    path: AppRoutes.ABOUT,
    element: <AboutPage />,
  },
  [AppRoutes.PROFILE]: {
    path: AppRoutes.PROFILE,
    element: (
      <RequireAuth>
        <ProfilePage />
      </RequireAuth>
    ),
  },
  [AppRoutes.NOT_FOUND]: {
    path: "*",
    element: <NotFoundPage />,
  },
};
