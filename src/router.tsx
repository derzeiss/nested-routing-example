import { createBrowserRouter, redirect } from "react-router";
import { AppLayout } from "./AppLayout";
import { isLoggedIn } from "./domain/user/sessionStore";
import { IndexPage } from "./pages/IndexPage";
import { LoginPage } from "./pages/LoginPage";
import { LogoutPage } from "./pages/LogoutPage";
import { DashboardPage } from "./pages/user/DashboardPage";
import { ProfilePage } from "./pages/user/ProfilePage";
import { UserLayout } from "./pages/user/UserLayout";

// Make routes symbols to use when navigating on pages
export const ROUTES = {
  user: {
    $: "/user",
    profile: "/user/profile",
  },
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
  },
};

const assertLoggedInLoader = () => !isLoggedIn() && redirect(ROUTES.auth.login);
const assertLoggedOutLoader = () => isLoggedIn() && redirect(ROUTES.user.$);

export const router = createBrowserRouter([
  {
    path: "",
    element: <AppLayout />,
    children: [
      {
        path: "",
        element: <IndexPage />,
        loader: assertLoggedOutLoader,
      },

      // authenticated routes (app)
      {
        path: "user",
        loader: assertLoggedInLoader,
        element: <UserLayout />,
        children: [
          {
            path: "",
            element: <DashboardPage />,
          },
          {
            path: "profile",
            element: <ProfilePage />,
          },
        ],
      },

      // unauthenticated routes (login, ...)
      {
        path: "auth",
        children: [
          {
            path: "",
            loader: assertLoggedOutLoader,
            children: [
              {
                path: "login",
                element: <LoginPage />,
              },
              // ...register, forgot-pw, reset-pw routes
            ],
          },
          {
            path: "logout",
            element: <LogoutPage />,
          },
        ],
      },
    ],
  },
]);
