import type { FC } from "react";
import { Card, Space, Tag, Typography } from "antd";
import { CalendarOutlined, EyeOutlined, UserOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { formatArticleDate, type Article } from "@/entities/Article";
import { getUserDisplayName, type User } from "@/entities/User";
import { AppRoutes } from "@/shared/config";
import { AppLink } from "@/shared/ui";
import * as cls from "./ArticleCard.module.scss";

interface Props {
  article: Article;
  author: User | undefined;
  className?: string;
}

export const ArticleCard: FC<Props> = ({ article, author, className }) => {
  const { t, i18n } = useTranslation();

  return (
    <AppLink
      to={`${AppRoutes.ARTICLES}/${article.id}`}
      className={clsx(cls.ArticleCardLink, className)}
    >
      <Card
        className={cls.card}
        hoverable
        {...(article.image
          ? { cover: <img className={cls.cover} src={article.image} alt={article.title} /> }
          : {})}
      >
        <Typography.Title className={cls.title} level={4}>
          {article.title}
        </Typography.Title>
        <Typography.Paragraph className={cls.subtitle} type="secondary" ellipsis={{ rows: 2 }}>
          {article.subtitle}
        </Typography.Paragraph>
        {article.tags.length > 0 && (
          <div className={cls.tags}>
            {article.tags.map((tag) => (
              <Tag key={tag}>{t(tag)}</Tag>
            ))}
          </div>
        )}
        <Space className={cls.meta} size="middle" wrap>
          <Typography.Text type="secondary">
            <UserOutlined /> {getUserDisplayName(author, t("Неизвестный автор"))}
          </Typography.Text>
          <Typography.Text type="secondary">
            <CalendarOutlined /> {formatArticleDate(article.createdAt, i18n.language)}
          </Typography.Text>
          <Typography.Text type="secondary">
            <EyeOutlined /> {article.views} {t("Просмотры")}
          </Typography.Text>
        </Space>
      </Card>
    </AppLink>
  );
};
