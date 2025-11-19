import { NavLink, Outlet } from "react-router";

export const UserLayout = () => {
  return (
    <div className="flex gap-4 px-4">
      <aside className="h-fit min-w-56 bg-white py-8 shadow-xl">
        <small className="mx-6 mb-4 block text-xs font-semibold tracking-wide text-neutral-500 uppercase">
          Menu
        </small>
        <NavLink className="clickable block px-6 py-3" to="/user" end>
          Index
        </NavLink>
        <NavLink className="clickable block px-6 py-3" to="/user/profile" end>
          Profile
        </NavLink>
      </aside>

      <div className="grow bg-white shadow-xl">
        <Outlet />
      </div>
    </div>
  );
};
