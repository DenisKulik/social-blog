/* eslint-disable react-refresh/only-export-components -- конфиг маршрутов с lazy-компонентами, а не Fast Refresh boundary */
import { lazy } from "react";
import type { RouteProps } from "react-router-dom";
import { AppRoutes } from "@/shared/config";
import NotFoundPage from "@/pages/NotFoundPage";
import { RequireAuth } from "./RequireAuth";

const MainPage = lazy(() => import("@/pages/MainPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ArticlesPage = lazy(() => import("@/pages/ArticlesPage"));
const ArticleDetailPage = lazy(() => import("@/pages/ArticleDetailPage"));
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
  [AppRoutes.ARTICLES]: {
    path: AppRoutes.ARTICLES,
    element: <ArticlesPage />,
  },
  [AppRoutes.ARTICLE_DETAIL]: {
    path: AppRoutes.ARTICLE_DETAIL,
    element: <ArticleDetailPage />,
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
