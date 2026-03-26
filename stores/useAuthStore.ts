import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = {
  id: string;
  name: string;
  email: string;
  permissions: string[];
};

type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  permissions: string[];

  login: (data: { user: User; token: string; permissions: string[] }) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      permissions: [],

      login: ({ user, token, permissions }) =>
        set({
          user,
          token,
          isAuthenticated: true,
          permissions,
        }),

      logout: () =>
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          permissions: [],
        }),
    }),
    {
      name: "auth-storage", // localStorage key
    },
  ),
);
