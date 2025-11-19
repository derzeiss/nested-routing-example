import type { UserSession } from "./types/UserSession";

export const USER_STORAGE_KEY = "__user";

/**
 * Mocked implementation of a login function that calls an external API.
 * @param email user email
 * @param pw user password
 * @returns user if login successful, null if credentials are invalid.
 */
export const login = async (email: string, pw: string) => {
  if (email !== "admin@admin" || pw !== "admin") return null;

  const user: UserSession = {
    email: "admin@admin",
    name: "Admin",
    role: "admin",
  };
  return Promise.resolve(user);
};

/**
 * Mock implementation of a logout function that calls an external API.
 * @returns Promise that resolves to void
 */
export const logout = () => {
  return Promise.resolve();
};
