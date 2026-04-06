import { createContext, useState, useEffect } from "react";
import { authApi } from "../utils/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const user = await authApi.getMe();
      setAuthUser(user);
    } catch {
      setAuthUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function login(credentials) {
    const user = await authApi.login(credentials);
    setAuthUser(user);
    return user;
  }

  async function signup(data) {
    const user = await authApi.signup(data);
    setAuthUser(user);
    return user;
  }

  async function logout() {
    await authApi.logout();
    setAuthUser(null);
  }

  return (
    <AuthContext.Provider value={{ authUser, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
