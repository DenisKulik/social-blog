import { useEffect, useMemo, useState } from "react";
import { Button, Col, Empty, Input, Row, Tag, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "@/app/providers/StoreProvider";
import {
  fetchArticlesList,
  getArticlesList,
  getArticlesListError,
  getArticlesListIsLoading,
} from "@/entities/Article";
import {
  fetchUsersList,
  getUserDisplayName,
  getUsersIsLoading,
  getUsersList,
  getUsersMap,
} from "@/entities/User";
import { ArticleCard } from "./ArticleCard/ArticleCard";
import { ArticleCardSkeleton } from "./ArticleCard/ArticleCardSkeleton";
import * as cls from "./ArticlesPage.module.scss";

const SKELETON_KEYS = Array.from({ length: 6 }, (_, index) => index);

const ArticlesPage = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const articles = useAppSelector(getArticlesList);
  const isLoading = useAppSelector(getArticlesListIsLoading);
  const error = useAppSelector(getArticlesListError);
  const users = useAppSelector(getUsersList);
  const usersIsLoading = useAppSelector(getUsersIsLoading);
  const usersMap = useAppSelector(getUsersMap);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    if (!isLoading && !error && articles.length === 0) {
      void dispatch(fetchArticlesList());
    }
  }, [articles.length, dispatch, error, isLoading]);

  useEffect(() => {
    if (!usersIsLoading && users.length === 0) {
      void dispatch(fetchUsersList());
    }
  }, [dispatch, users.length, usersIsLoading]);

  const tags = useMemo(() => {
    const uniqueTags = new Set<string>();

    articles.forEach((article) => {
      article.tags.forEach((tag) => uniqueTags.add(tag));
    });

    return [...uniqueTags].sort((a, b) => a.localeCompare(b));
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return articles.filter((article) => {
      const authorName = getUserDisplayName(usersMap[article.authorId]);
      const matchesQuery =
        query.length === 0 ||
        [article.title, article.subtitle, authorName].some((value) =>
          value.toLowerCase().includes(query),
        );
      const matchesTags =
        selectedTags.length === 0 || selectedTags.some((tag) => article.tags.includes(tag));

      return matchesQuery && matchesTags;
    });
  }, [articles, searchQuery, selectedTags, usersMap]);

  const toggleTag = (tag: string, checked: boolean) => {
    setSelectedTags((prev) => {
      if (!checked) {
        return prev.filter((item) => item !== tag);
      }

      return prev.includes(tag) ? prev : [...prev, tag];
    });
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedTags([]);
  };

  const isEmpty = !isLoading && !error && articles.length === 0;
  const isLoadingList = isLoading && articles.length === 0;
  const hasActiveFilters = searchQuery.trim().length > 0 || selectedTags.length > 0;

  return (
    <div className={cls.ArticlesPage}>
      <header className={cls.header}>
        <Typography.Title className={cls.title} level={2}>
          {t("Статьи")}
        </Typography.Title>
        <Typography.Paragraph className={cls.subtitle} type="secondary">
          {t("Полезные материалы, заметки и разборы")}
        </Typography.Paragraph>
      </header>

      {articles.length > 0 && (
        <div className={cls.controls}>
          <Input
            className={cls.search}
            allowClear
            prefix={<SearchOutlined />}
            placeholder={t("Поиск по статьям")}
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          <div className={cls.filterTags} role="group" aria-label={t("Фильтр по тегам")}>
            <Tag.CheckableTag
              checked={selectedTags.length === 0}
              onChange={() => setSelectedTags([])}
            >
              {t("Все")}
            </Tag.CheckableTag>
            {tags.map((tag) => (
              <Tag.CheckableTag
                key={tag}
                checked={selectedTags.includes(tag)}
                onChange={(checked) => toggleTag(tag, checked)}
              >
                {t(tag)}
              </Tag.CheckableTag>
            ))}
          </div>
        </div>
      )}

      {isLoadingList && (
        <div role="status" aria-label={t("Загрузка статей")}>
          <Row gutter={[24, 24]}>
            {SKELETON_KEYS.map((key) => (
              <Col key={key} xs={24} sm={12} xl={8}>
                <ArticleCardSkeleton />
              </Col>
            ))}
          </Row>
        </div>
      )}

      {error && articles.length === 0 && (
        <Typography.Paragraph type="danger">{t(error)}</Typography.Paragraph>
      )}
      {isEmpty && <Empty description={t("Статей пока нет")} />}

      {hasActiveFilters && filteredArticles.length === 0 && articles.length > 0 && (
        <Empty description={t("По запросу ничего не найдено")}>
          <Button onClick={resetFilters}>{t("Сбросить фильтры")}</Button>
        </Empty>
      )}

      <Row gutter={[24, 24]}>
        {filteredArticles.map((article) => (
          <Col key={article.id} xs={24} sm={12} xl={8}>
            <ArticleCard article={article} author={usersMap[article.authorId]} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ArticlesPage;
