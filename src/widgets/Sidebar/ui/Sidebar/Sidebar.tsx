import { useState, type ReactNode } from "react";
import { Button } from "antd";
import {
  HomeOutlined,
  InfoCircleOutlined,
  MenuOutlined,
  ReadOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { clsx } from "clsx";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { AppRoutes } from "@/shared/config";
import { useAppSelector } from "@/app/providers/StoreProvider";
import { getUserAuthData } from "@/entities/User";
import * as cls from "./Sidebar.module.scss";

interface NavItem {
  to: string;
  labelKey: string;
  icon: ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { to: AppRoutes.MAIN, labelKey: "Главная страница", icon: <HomeOutlined /> },
  { to: AppRoutes.ABOUT, labelKey: "О нас", icon: <InfoCircleOutlined /> },
  { to: AppRoutes.ARTICLES, labelKey: "Статьи", icon: <ReadOutlined /> },
  { to: AppRoutes.PROFILE, labelKey: "Профиль", icon: <UserOutlined /> },
];

const PUBLIC_NAV_ITEMS = NAV_ITEMS.filter((item) => item.to !== AppRoutes.PROFILE);

interface Props {
  className?: string;
}

export const Sidebar = ({ className }: Props) => {
  const { t } = useTranslation();
  const authData = useAppSelector(getUserAuthData);
  const [collapsed, setCollapsed] = useState(false);

  const navItems = authData ? NAV_ITEMS : PUBLIC_NAV_ITEMS;

  const onToggle = () => {
    setCollapsed((prev) => !prev);
  };

  return (
    <div className={clsx(cls.Sidebar, { [cls.collapsed]: collapsed }, [className])}>
      <Button className={cls.toggle} type="text" onClick={onToggle}>
        <MenuOutlined />
      </Button>
      <nav className={cls.nav}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === AppRoutes.MAIN}
            className={({ isActive }) => clsx(cls.navItem, { [cls.active]: isActive })}
          >
            <span className={cls.navIcon}>{item.icon}</span>
            <span className={cls.navLabel}>{t(item.labelKey)}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};
