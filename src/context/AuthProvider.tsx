import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import User from "../models/User";
import LoadingPage from "../pages/LoadingPage";
import { getUser } from "../services/user";

interface AuthContextType {
  isAuthenticated: boolean | null;
  user: User | null;
  refreshAuthStatus: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: null,
  user: null,
  refreshAuthStatus: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const refreshAuthStatus = async () => {
    const user = await getUser();
    setUser(user);
    if (user) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    refreshAuthStatus();
  }, []);

  if (isAuthenticated === null) {
    return <LoadingPage />;
  }

  return <AuthContext.Provider value={{ isAuthenticated, refreshAuthStatus, user }}>{children}</AuthContext.Provider>;
}
