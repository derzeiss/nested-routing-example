import { Link } from "react-router";
import { ROUTES } from "../../router";

export const DashboardPage = () => {
  return (
    <main className="content my-10">
      <h1 className="text-xl font-semibold">User Index Logged in</h1>
      <Link className="inline-link mt-4 block" to={ROUTES.auth.logout}>
        Logout
      </Link>
    </main>
  );
};
