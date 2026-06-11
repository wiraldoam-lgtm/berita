import { useAuth } from "./useAuth.js";

export function useProfile() {
  const { user } = useAuth();
  return user;
}
