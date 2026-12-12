import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { createJsonResponse } from "@test/mockFetchResponse";
import { renderWithProviders } from "@test/renderWithProviders";
import type { StateSchema } from "@/app/providers/StoreProvider";
import type { Article } from "@/entities/Article";
import type { ArticleComment } from "@/entities/Comment";
import type { User } from "@/entities/User";
import ArticleDetailPage from "./ArticleDetailPage";

const users: User[] = [
  { id: "2", username: "social-blog", name: "Команда social-blog" },
  { id: "3", username: "alexey", name: "Алексей Петров" },
];

const comments: ArticleComment[] = [
  {
    id: "1",
    articleId: "1",
    authorId: "3",
    text: "Полезный разбор, спасибо!",
    createdAt: "2025-02-11T09:15:00.000Z",
  },
];

const article: Article = {
  id: "1",
  title: "Как устроен Feature-Sliced Design",
  subtitle: "Разбираем слои и правила импортов",
  createdAt: "2025-02-10",
  views: 1284,
  authorId: "2",
  tags: ["IT", "Разработка"],
  content: ["Первый абзац статьи.", "Второй абзац статьи."],
};

const articleState = {
  article: {
    list: [],
    listIsLoading: false,
    details: article,
    detailsIsLoading: false,
  },
  user: { users },
};

const getRequestUrl = (input: RequestInfo | URL): string => {
  if (typeof input === "string") {
    return input;
  }

  return input instanceof URL ? input.href : input.url;
};

const renderArticlePage = (id: string, initialState: Partial<StateSchema>) =>
  renderWithProviders(
    <Routes>
      <Route path="/articles/:id" element={<ArticleDetailPage />} />
    </Routes>,
    { initialState, initialEntries: [`/articles/${id}`] },
  );

describe("ArticleDetailPage", () => {
  const fetchMock = jest.spyOn(globalThis, "fetch");

  beforeEach(() => {
    // Страница дозагружает статью и комментарии из API. Отвечаем по URL,
    // чтобы данные из initialState не перезаписывались pending-состоянием.
    fetchMock.mockImplementation((input) => {
      const url = getRequestUrl(input);

      if (url.includes("/comments")) {
        return Promise.resolve(createJsonResponse([]));
      }

      if (url.includes("/articles/")) {
        return Promise.resolve(createJsonResponse(article));
      }

      return new Promise<Response>(() => {});
    });
  });

  afterAll(() => {
    fetchMock.mockRestore();
  });

  it("показывает статью, полученную по id из маршрута", () => {
    renderArticlePage("1", articleState);

    expect(
      screen.getByRole("heading", { name: "Как устроен Feature-Sliced Design" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Первый абзац статьи.")).toBeInTheDocument();
    expect(screen.getByText("Команда social-blog")).toBeInTheDocument();
    expect(screen.getByText("IT")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Назад к статьям/ })).toHaveAttribute(
      "href",
      "/articles",
    );
  });

  it("выводит комментарии с именами авторов", async () => {
    fetchMock.mockImplementation((input) => {
      const url = getRequestUrl(input);

      if (url.includes("/comments")) {
        return Promise.resolve(createJsonResponse(comments));
      }

      if (url.includes("/articles/")) {
        return Promise.resolve(createJsonResponse(article));
      }

      return new Promise<Response>(() => {});
    });

    renderArticlePage("1", articleState);

    expect(await screen.findByText("Полезный разбор, спасибо!")).toBeInTheDocument();
    expect(screen.getByText("Алексей Петров")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Комментарии (1)" })).toBeInTheDocument();
  });

  it("показывает скелетон, пока статья загружается", () => {
    fetchMock.mockImplementation((input) => {
      if (getRequestUrl(input).includes("/comments")) {
        return Promise.resolve(createJsonResponse([]));
      }

      return new Promise<Response>(() => {});
    });

    renderArticlePage("1", {
      article: {
        list: [],
        listIsLoading: false,
        detailsIsLoading: true,
      },
      user: { users },
    });

    expect(screen.getByRole("status", { name: "Загрузка статьи" })).toBeInTheDocument();
  });

  it("показывает скелетон, пока комментарии загружаются", () => {
    fetchMock.mockImplementation((input) => {
      if (getRequestUrl(input).includes("/comments")) {
        return new Promise<Response>(() => {});
      }

      return Promise.resolve(createJsonResponse(article));
    });

    renderArticlePage("1", articleState);

    expect(screen.getByRole("status", { name: "Загрузка комментариев" })).toBeInTheDocument();
  });

  it("показывает заглушку, если комментариев нет", async () => {
    renderArticlePage("1", articleState);

    expect(await screen.findByText("Комментариев пока нет")).toBeInTheDocument();
  });

  it("показывает «Статья не найдена», если статьи с таким id нет", async () => {
    fetchMock.mockResolvedValue(createJsonResponse({ message: "Not found" }, 404));

    renderArticlePage("42", {
      article: {
        list: [],
        listIsLoading: false,
        detailsIsLoading: false,
      },
      user: { users },
    });

    expect(await screen.findByText("Статья не найдена")).toBeInTheDocument();
  });
});
