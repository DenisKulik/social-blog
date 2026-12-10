import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/app/providers/StoreProvider";
import { getUserAuthData, getUserIsInitialized } from "@/entities/User";
import { AppRoutes } from "@/shared/config";
import { PageLoader } from "@/shared/ui";

interface Props {
  children: ReactNode;
}

export const RequireAuth = ({ children }: Props) => {
  const isInitialized = useAppSelector(getUserIsInitialized);
  const authData = useAppSelector(getUserAuthData);

  if (!isInitialized) {
    return <PageLoader />;
  }

  if (!authData) {
    return <Navigate to={AppRoutes.MAIN} replace />;
  }

  return children;
};
