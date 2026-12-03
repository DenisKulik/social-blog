import { screen } from "@testing-library/react";
import { renderWithProviders } from "@test/renderWithProviders";
import type { StateSchema } from "@/app/providers/StoreProvider";
import type { Profile } from "@/entities/Profile";
import ProfilePage from "./ProfilePage";

const profile: Profile = {
  first: "Elon",
  lastname: "Musk",
  age: 55,
  currency: "RUB",
  country: "RU",
  username: "admin",
  avatar: "https://example.com/avatar.jpg",
};

const authorizedState: Partial<StateSchema> = {
  user: { authData: { id: "1", username: "admin" } },
  profile: { data: profile, isLoading: false },
};

describe("ProfilePage", () => {
  it("просит войти в систему, если пользователь не авторизован", () => {
    renderWithProviders(<ProfilePage />);

    expect(
      screen.getByText("Войдите в систему, чтобы просматривать профиль пользователя"),
    ).toBeInTheDocument();
  });

  it("не запрашивает профиль повторно, если он уже есть в store", () => {
    const fetchMock = jest.spyOn(globalThis, "fetch");

    renderWithProviders(<ProfilePage />, { initialState: authorizedState });

    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByText("Elon Musk")).toBeInTheDocument();

    fetchMock.mockRestore();
  });
});
