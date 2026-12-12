import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Result, Space, Tag, Typography } from "antd";
import { ArrowLeftOutlined, CalendarOutlined, EyeOutlined, UserOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "@/app/providers/StoreProvider";
import {
  ARTICLE_NOT_FOUND,
  fetchArticleById,
  formatArticleDate,
  getArticleDetails,
  getArticleDetailsError,
} from "@/entities/Article";
import {
  fetchCommentsByArticleId,
  getCommentsError,
  getCommentsIsLoading,
  getCommentsList,
} from "@/entities/Comment";
import {
  fetchUsersList,
  getUserDisplayName,
  getUsersIsLoading,
  getUsersList,
  getUsersMap,
} from "@/entities/User";
import { AppRoutes } from "@/shared/config";
import { AppLink } from "@/shared/ui";
import { ArticleDetailSkeleton } from "./ArticleDetailSkeleton/ArticleDetailSkeleton";
import { CommentList } from "./CommentList/CommentList";
import * as cls from "./ArticleDetailPage.module.scss";

const ArticleDetailPage = () => {
  const { t, i18n } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const article = useAppSelector(getArticleDetails);
  const error = useAppSelector(getArticleDetailsError);
  const comments = useAppSelector(getCommentsList);
  const commentsIsLoading = useAppSelector(getCommentsIsLoading);
  const commentsError = useAppSelector(getCommentsError);
  const users = useAppSelector(getUsersList);
  const usersIsLoading = useAppSelector(getUsersIsLoading);
  const usersMap = useAppSelector(getUsersMap);

  useEffect(() => {
    if (id) {
      void dispatch(fetchArticleById(id));
      void dispatch(fetchCommentsByArticleId(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (!usersIsLoading && users.length === 0) {
      void dispatch(fetchUsersList());
    }
  }, [dispatch, users.length, usersIsLoading]);

  const isCurrentArticle = article !== undefined && article.id === id;

  const backLink = (
    <AppLink to={AppRoutes.ARTICLES} className={cls.backLink}>
      <ArrowLeftOutlined />
      {t("Назад к статьям")}
    </AppLink>
  );

  if (!id) {
    return (
      <div className={cls.ArticleDetailPage}>
        {backLink}
        <Result status="404" title={t("Статья не найдена")} />
      </div>
    );
  }

  if (error && !isCurrentArticle) {
    return (
      <div className={cls.ArticleDetailPage}>
        {backLink}
        <Result status={error === ARTICLE_NOT_FOUND ? "404" : "error"} title={t(error)} />
      </div>
    );
  }

  if (!isCurrentArticle) {
    return (
      <div className={cls.ArticleDetailPage}>
        {backLink}
        <ArticleDetailSkeleton />
      </div>
    );
  }

  const author = usersMap[article.authorId];

  return (
    <article className={cls.ArticleDetailPage}>
      {backLink}

      <header className={cls.header}>
        <Typography.Title className={cls.title} level={1}>
          {article.title}
        </Typography.Title>
        <Typography.Paragraph className={cls.subtitle} type="secondary">
          {article.subtitle}
        </Typography.Paragraph>
        {article.tags.length > 0 && (
          <div className={cls.tags}>
            {article.tags.map((tag) => (
              <Tag key={tag}>{t(tag)}</Tag>
            ))}
          </div>
        )}
        <Space className={cls.meta} size="large" wrap>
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
      </header>

      {article.image && <img className={cls.cover} src={article.image} alt={article.title} />}

      <div className={cls.content}>
        {article.content.map((paragraph, index) => (
          <Typography.Paragraph key={index}>{paragraph}</Typography.Paragraph>
        ))}
      </div>

      <CommentList
        comments={comments}
        usersMap={usersMap}
        isLoading={commentsIsLoading}
        error={commentsError}
      />
    </article>
  );
};

export default ArticleDetailPage;
