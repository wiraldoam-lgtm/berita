import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getCurrentUser, login as loginService, logout as logoutService, register as registerService } from "../services/authService.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getCurrentUser());
    setLoading(false);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login: async (email, password) => {
        const nextUser = await loginService(email, password);
        setUser(nextUser);
        return nextUser;
      },
      register: async (payload) => {
        const nextUser = await registerService(payload);
        setUser(nextUser);
        return nextUser;
      },
      logout: async () => {
        await logoutService();
        setUser(null);
      }
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  return useContext(AuthContext);
}
