import { createJsonResponse } from "@test/mockFetchResponse";
import { createReduxStore } from "@/app/providers/StoreProvider";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";
import type { Profile } from "../../types/profile";
import { PROFILE_SAVE_ERROR, updateProfileData } from "./updateProfileData";

const profile: Profile = {
  first: "Elon",
  lastname: "Musk",
  age: 55,
  currency: "USD",
  country: "US",
  username: "admin",
  avatar: "https://example.com/avatar.jpg",
};

describe("updateProfileData", () => {
  const fetchMock = jest.spyOn(globalThis, "fetch");

  beforeEach(() => {
    localStorage.clear();
    fetchMock.mockReset();
  });

  afterAll(() => {
    fetchMock.mockRestore();
  });

  it("сохраняет профиль через PUT /profile с телом и заголовком авторизации", async () => {
    localStorage.setItem(USER_LOCALSTORAGE_KEY, JSON.stringify({ id: "1", username: "admin" }));
    fetchMock.mockResolvedValue(createJsonResponse(profile));

    const store = createReduxStore();
    const result = await store.dispatch(updateProfileData(profile)).unwrap();

    expect(result).toEqual(profile);
    expect(fetchMock).toHaveBeenCalledWith("http://localhost:8000/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        authorization: "admin",
      },
      body: JSON.stringify(profile),
    });
    expect(store.getState().profile.data).toEqual(profile);
    expect(store.getState().profile.isSaving).toBe(false);
  });

  it("сохраняет ошибку при неуспешном ответе", async () => {
    fetchMock.mockResolvedValue(createJsonResponse({ message: "Error" }, 500));

    const store = createReduxStore();
    await store.dispatch(updateProfileData(profile));

    expect(store.getState().profile.data).toBeUndefined();
    expect(store.getState().profile.error).toBe(PROFILE_SAVE_ERROR);
    expect(store.getState().profile.isSaving).toBe(false);
  });

  it("сохраняет ошибку при сетевом сбое", async () => {
    fetchMock.mockRejectedValue(new Error("network"));

    const store = createReduxStore();
    await store.dispatch(updateProfileData(profile));

    expect(store.getState().profile.error).toBe(PROFILE_SAVE_ERROR);
  });
});
