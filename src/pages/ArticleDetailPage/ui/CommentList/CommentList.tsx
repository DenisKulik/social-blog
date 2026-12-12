import { Avatar, Skeleton, Typography } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { formatArticleDate } from "@/entities/Article";
import type { ArticleComment } from "@/entities/Comment";
import { getUserDisplayName, type User } from "@/entities/User";
import * as cls from "./CommentList.module.scss";

interface Props {
  comments: ArticleComment[];
  usersMap: Record<string, User>;
  isLoading: boolean;
  error: string | undefined;
}

export const CommentList = ({ comments, usersMap, isLoading, error }: Props) => {
  const { t, i18n } = useTranslation();

  return (
    <section className={cls.CommentList} aria-labelledby="article-comments">
      <Typography.Title id="article-comments" className={cls.title} level={3}>
        {t("Комментарии")}
        {!isLoading && !error ? ` (${comments.length})` : null}
      </Typography.Title>

      {isLoading && (
        <div role="status" aria-label={t("Загрузка комментариев")}>
          <Skeleton active avatar paragraph={{ rows: 3 }} />
        </div>
      )}

      {!isLoading && error && <Typography.Text type="danger">{t(error)}</Typography.Text>}

      {!isLoading && !error && comments.length === 0 && (
        <Typography.Text type="secondary">{t("Комментариев пока нет")}</Typography.Text>
      )}

      {!isLoading && !error && comments.length > 0 && (
        <ul className={cls.list}>
          {comments.map((comment) => {
            const author = usersMap[comment.authorId];

            return (
              <li key={comment.id} className={cls.comment}>
                <Avatar
                  className={cls.avatar}
                  size={40}
                  icon={<UserOutlined />}
                  {...(author?.avatar ? { src: author.avatar } : {})}
                />
                <div className={cls.body}>
                  <div className={cls.header}>
                    <Typography.Text strong>
                      {getUserDisplayName(author, t("Неизвестный автор"))}
                    </Typography.Text>
                    <Typography.Text className={cls.date} type="secondary">
                      {formatArticleDate(comment.createdAt, i18n.language)}
                    </Typography.Text>
                  </div>
                  <Typography.Paragraph className={cls.text}>{comment.text}</Typography.Paragraph>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
