import { useSessionStore } from "../../domain/user/sessionStore";

export const ProfilePage = () => {
  const { user } = useSessionStore();

  return (
    <main className="content my-10">
      <h1 className="text-xl font-semibold">Profile</h1>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </main>
  );
};
