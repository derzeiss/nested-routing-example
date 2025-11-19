import { createStore, useStore } from "zustand";
import { persist } from "zustand/middleware";
import { USER_STORAGE_KEY } from "./auth";
import type { UserSession } from "./types/UserSession";

interface UserStore {
  user: UserSession | null;
  setSessionUser: (user: UserSession | null) => void;
}

// Define as vanilla store first so we can use it in router-loaders
export const sessionStore = createStore<UserStore>()(
  persist(
    (set) => ({
      user: null,
      setSessionUser: (user) => set({ user }),
    }),
    { name: USER_STORAGE_KEY },
  ),
);

export const useSessionStore = () => useStore(sessionStore);

export const isLoggedIn = () => {
  return !!sessionStore.getState().user;
};
