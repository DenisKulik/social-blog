import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@test/renderWithProviders";
import type { StateSchema } from "@/app/providers/StoreProvider";
import type { Article } from "@/entities/Article";
import type { User } from "@/entities/User";
import ArticlesPage from "./ArticlesPage";

const users: User[] = [
  { id: "1", username: "social-blog", name: "Команда social-blog" },
  { id: "2", username: "alexey", name: "Алексей Петров" },
];

const articles: Article[] = [
  {
    id: "1",
    title: "Статья про Feature-Sliced Design",
    subtitle: "Как устроены слои и слайсы",
    createdAt: "2025-02-10",
    views: 10,
    authorId: "1",
    tags: ["IT", "Разработка"],
    content: ["Первый абзац"],
  },
  {
    id: "2",
    title: "Статья про Redux Toolkit",
    subtitle: "Слайсы, thunks и типизация",
    createdAt: "2025-03-04",
    views: 20,
    authorId: "2",
    tags: ["Наука"],
    content: ["Второй абзац"],
  },
];

const stateWithArticles: Partial<StateSchema> = {
  article: {
    list: articles,
    listIsLoading: false,
    detailsIsLoading: false,
  },
  user: { users },
};

describe("ArticlesPage", () => {
  it("выводит список статей со ссылками на детальные страницы", () => {
    const fetchMock = jest.spyOn(globalThis, "fetch");

    renderWithProviders(<ArticlesPage />, { initialState: stateWithArticles });

    expect(screen.getByText("Статья про Feature-Sliced Design")).toBeInTheDocument();
    expect(screen.getByText("Статья про Redux Toolkit")).toBeInTheDocument();
    expect(screen.getByText("Команда social-blog")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();

    const link = screen.getByRole("link", { name: /Статья про Feature-Sliced Design/ });

    expect(link).toHaveAttribute("href", "/articles/1");

    fetchMock.mockRestore();
  });

  it("показывает ошибку, если список не загрузился", () => {
    const fetchMock = jest.spyOn(globalThis, "fetch");

    renderWithProviders(<ArticlesPage />, {
      initialState: {
        article: {
          list: [],
          listIsLoading: false,
          listError: "Не удалось загрузить список статей",
          detailsIsLoading: false,
        },
        user: { users },
      },
    });

    expect(screen.getByText("Не удалось загрузить список статей")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();

    fetchMock.mockRestore();
  });

  it("показывает скелетон, пока статьи загружаются", () => {
    const fetchMock = jest.spyOn(globalThis, "fetch");

    renderWithProviders(<ArticlesPage />, {
      initialState: {
        article: {
          list: [],
          listIsLoading: true,
          detailsIsLoading: false,
        },
        user: { users },
      },
    });

    expect(screen.getByRole("status", { name: "Загрузка статей" })).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();

    fetchMock.mockRestore();
  });

  it("фильтрует статьи по поисковому запросу", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ArticlesPage />, { initialState: stateWithArticles });

    await user.type(screen.getByPlaceholderText("Поиск по статьям"), "Redux");

    expect(screen.getByText("Статья про Redux Toolkit")).toBeInTheDocument();
    expect(screen.queryByText("Статья про Feature-Sliced Design")).not.toBeInTheDocument();
  });

  it("ищет статьи по имени автора", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ArticlesPage />, { initialState: stateWithArticles });

    await user.type(screen.getByPlaceholderText("Поиск по статьям"), "Алексей");

    expect(screen.getByText("Статья про Redux Toolkit")).toBeInTheDocument();
    expect(screen.queryByText("Статья про Feature-Sliced Design")).not.toBeInTheDocument();
  });

  it("фильтрует статьи по выбранному тегу", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ArticlesPage />, { initialState: stateWithArticles });

    const filters = screen.getByRole("group", { name: "Фильтр по тегам" });

    await user.click(within(filters).getByText("Наука"));

    expect(screen.getByText("Статья про Redux Toolkit")).toBeInTheDocument();
    expect(screen.queryByText("Статья про Feature-Sliced Design")).not.toBeInTheDocument();
  });
});
