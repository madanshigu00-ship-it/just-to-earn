import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import api from "@/services/api";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  plan: "free" | "pro" | "enterprise";
  isEmailVerified: boolean;
  referralCode?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, referralCode?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const normalizeUser = (user: any): AuthUser => ({
  id: user?.id || user?._id?.toString() || "",
  name: user?.name || "",
  email: user?.email || "",
  role: user?.role || "user",
  plan: user?.plan || "free",
  isEmailVerified: Boolean(user?.isEmailVerified),
  referralCode: user?.referralCode,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const queryClient = useQueryClient();

  const fetchMe = async () => {
    try {
      const { data } = await api.get("/auth/me");
      setUser(normalizeUser(data.user));
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchMe();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    localStorage.removeItem("jte_token");
    queryClient.clear();
    setUser(null);

    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("jte_token", data.token);
    setUser(normalizeUser(data.user));
    await fetchMe();
  };

  const register = async (name: string, email: string, password: string, referralCode?: string) => {
    setLoading(true);
    localStorage.removeItem("jte_token");
    queryClient.clear();
    setUser(null);

    await api.post("/auth/register", { name, email, password, referralCode });
    setLoading(false);
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.warn("Logout request failed:", error);
    } finally {
      localStorage.removeItem("jte_token");
      queryClient.clear();
      setUser(null);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
