import { useEffect } from "react";
import { Typography } from "antd";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "@/app/providers/StoreProvider";
import {
  fetchProfileData,
  getProfileData,
  getProfileError,
  getProfileIsLoading,
} from "@/entities/Profile";
import { getUserAuthData } from "@/entities/User";
import { Loader } from "@/shared/ui";
import { ProfileCard } from "./ProfileCard/ProfileCard";
import * as cls from "./ProfilePage.module.scss";

const ProfilePage = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const authData = useAppSelector(getUserAuthData);
  const profile = useAppSelector(getProfileData);
  const isLoading = useAppSelector(getProfileIsLoading);
  const error = useAppSelector(getProfileError);

  useEffect(() => {
    if (authData && !profile) {
      void dispatch(fetchProfileData());
    }
  }, [authData, dispatch, profile]);

  if (!authData) {
    return (
      <div className={cls.ProfilePage}>
        <Typography.Title className={cls.title} level={2}>
          {t("Профиль")}
        </Typography.Title>
        <Typography.Paragraph>
          {t("Войдите в систему, чтобы просматривать профиль пользователя")}
        </Typography.Paragraph>
      </div>
    );
  }

  return (
    <div className={cls.ProfilePage}>
      <Typography.Title className={cls.title} level={2}>
        {t("Профиль")}
      </Typography.Title>
      {isLoading && !profile && <Loader />}
      {error && !profile && <Typography.Paragraph type="danger">{error}</Typography.Paragraph>}
      {profile && <ProfileCard profile={profile} />}
    </div>
  );
};

export default ProfilePage;
