import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { ROUTES } from "../router";
import { useSessionStore } from "../domain/user/sessionStore";
import { login } from "../domain/user/auth";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { setSessionUser } = useSessionStore();
  const [formError, setFormError] = useState("");

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const values = Object.fromEntries(new FormData(ev.currentTarget));
    const user = await login(values.email + "", values.password + "");

    if (!user) return setFormError("Invalid credentials, please try again.");

    setSessionUser(user);
    navigate(ROUTES.user.$);
  };

  return (
    <div className="mx-auto my-10 max-w-sm bg-white p-8 shadow-xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        <h1 className="text-2xl font-semibold">Login</h1>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">E-Mail</span>
          <input
            name="email"
            type="text"
            placeholder="admin@admin"
            className="block w-full bg-neutral-100 p-3"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Password</span>
          <input
            name="password"
            type="password"
            placeholder="admin"
            className="block w-full bg-neutral-100 p-3"
          />
        </label>

        <div className="mt-6">
          {formError && (
            <div className="mb-2 bg-red-100 px-3 py-3 text-sm text-red-700 italic">
              {formError}
            </div>
          )}

          <button className="w-full cursor-pointer bg-neutral-900 px-6 py-3 text-white">
            Login
          </button>
        </div>
      </form>
    </div>
  );
};
