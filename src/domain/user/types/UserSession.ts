import type { Role } from "./Role";

export interface UserSession {
  email: string;
  name: string;
  role: Role;
}
