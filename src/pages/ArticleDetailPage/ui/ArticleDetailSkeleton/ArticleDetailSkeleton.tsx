import { Skeleton } from "antd";
import { useTranslation } from "react-i18next";
import * as cls from "./ArticleDetailSkeleton.module.scss";

export const ArticleDetailSkeleton = () => {
  const { t } = useTranslation();

  return (
    <div className={cls.ArticleDetailSkeleton} role="status" aria-label={t("Загрузка статьи")}>
      <Skeleton active title={{ width: "70%" }} paragraph={{ rows: 2 }} />
      <Skeleton.Image
        active
        styles={{
          root: { display: "block", width: "100%", height: 320, margin: "24px 0" },
          content: { width: "100%", height: "100%", borderRadius: 20 },
        }}
      />
      <Skeleton active title={false} paragraph={{ rows: 7 }} />
    </div>
  );
};
