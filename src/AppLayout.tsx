import { Link, Outlet } from "react-router";
import { useSessionStore } from "./domain/user/sessionStore";
import { ROUTES } from "./router";

export const AppLayout = () => {
  const { user } = useSessionStore();

  return (
    <>
      <header className="m-4 flex items-center justify-between bg-white px-6 py-5 shadow-xl">
        <Link to="/" className="text-sm font-semibold tracking-wide uppercase">
          Logo
        </Link>
        {user ? (
          <Link className="inline-link" to={ROUTES.user.profile}>
            {user.name}
          </Link>
        ) : (
          <Link className="inline-link" to={ROUTES.auth.login}>
            Login
          </Link>
        )}
      </header>

      <Outlet />
    </>
  );
};
