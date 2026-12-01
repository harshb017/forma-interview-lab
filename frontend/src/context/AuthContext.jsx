import { createContext, useContext, useEffect, useState } from "react";
import { api, getToken } from "../api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));
  useEffect(() => {
    if (!getToken()) return;
    api("/auth/me").then(data => setUser(data.user)).catch(() => localStorage.removeItem("forma_token")).finally(() => setLoading(false));
  }, []);
  const authenticate = async (path, payload) => {
    const data = await api(path, { method: "POST", body: JSON.stringify(payload) });
    localStorage.setItem("forma_token", data.token); setUser(data.user); return data.user;
  };
  const logout = () => { localStorage.removeItem("forma_token"); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, signup: p => authenticate("/auth/signup", p), login: p => authenticate("/auth/login", p), logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
