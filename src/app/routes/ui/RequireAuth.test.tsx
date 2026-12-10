import { screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { renderWithProviders } from "@test/renderWithProviders";
import type { StateSchema } from "@/app/providers/StoreProvider";
import { RequireAuth } from "./RequireAuth";

const renderAt = (path: string, initialState?: Partial<StateSchema>) =>
  renderWithProviders(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<div>Главная</div>} />
        <Route
          path="/profile"
          element={
            <RequireAuth>
              <div>Защищённая страница</div>
            </RequireAuth>
          }
        />
      </Routes>
    </MemoryRouter>,
    { withRouter: false, ...(initialState ? { initialState } : {}) },
  );

describe("RequireAuth", () => {
  it("редиректит неавторизованного пользователя на главную", () => {
    renderAt("/profile", { user: { isInitialized: true } });

    expect(screen.getByText("Главная")).toBeInTheDocument();
    expect(screen.queryByText("Защищённая страница")).not.toBeInTheDocument();
  });

  it("показывает защищённый контент авторизованному пользователю", () => {
    renderAt("/profile", {
      user: { authData: { id: "1", username: "admin" }, isInitialized: true },
    });

    expect(screen.getByText("Защищённая страница")).toBeInTheDocument();
  });

  it("не редиректит, пока данные авторизации не инициализированы", () => {
    renderAt("/profile", { user: {} });

    expect(screen.queryByText("Главная")).not.toBeInTheDocument();
    expect(screen.queryByText("Защищённая страница")).not.toBeInTheDocument();
  });
});
