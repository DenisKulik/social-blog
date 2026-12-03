import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@test/renderWithProviders";
import { createJsonResponse } from "@test/mockFetchResponse";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";
import type { Profile } from "@/entities/Profile";
import { ProfileCard } from "./ProfileCard";

const profile: Profile = {
  first: "Elon",
  lastname: "Musk",
  age: 55,
  currency: "RUB",
  country: "RU",
  username: "admin",
  avatar: "https://example.com/avatar.jpg",
};

describe("ProfileCard", () => {
  const fetchMock = jest.spyOn(globalThis, "fetch");

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem(USER_LOCALSTORAGE_KEY, JSON.stringify({ id: "1", username: "admin" }));
    fetchMock.mockReset();
  });

  afterAll(() => {
    fetchMock.mockRestore();
  });

  it("отправляет PUT-запрос при сохранении", async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValue(createJsonResponse(profile));

    renderWithProviders(<ProfileCard profile={profile} />);

    await user.click(screen.getByRole("button", { name: /Редактировать/ }));
    expect(await screen.findByLabelText("Имя")).toHaveValue(profile.first);
    await user.click(screen.getByRole("button", { name: /Сохранить/ }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:8000/profile",
      expect.objectContaining({ method: "PUT" }),
    );
  });
});
