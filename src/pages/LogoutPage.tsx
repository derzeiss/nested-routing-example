import { useEffect } from "react";
import { useSessionStore } from "../domain/user/sessionStore";
import { logout } from "../domain/user/auth";
import { useNavigate } from "react-router";
import { ROUTES } from "../router";

export const LogoutPage = () => {
  const { setSessionUser } = useSessionStore();
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      await logout();
      setSessionUser(null);
      navigate(ROUTES.auth.login);
    })();
  }, [setSessionUser, navigate]);

  return (
    <h1 className="px-content mx-auto my-10 text-xl font-semibold">
      Logging you out...
    </h1>
  );
};
