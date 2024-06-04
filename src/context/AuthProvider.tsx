import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import LoadingPage from "../pages/LoadingPage";
import { checkAuth } from "../services/auth";

interface AuthContextType {
  isAuthenticated: boolean | null;
  refreshAuthStatus: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: null,
  refreshAuthStatus: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  const refreshAuthStatus = async () => {
    const authStatus = await checkAuth();
    setIsAuthenticated(authStatus);
  };

  useEffect(() => {
    refreshAuthStatus();
  }, []);

  if (isAuthenticated === null) {
    return <LoadingPage />;
  }

  return <AuthContext.Provider value={{ isAuthenticated, refreshAuthStatus }}>{children}</AuthContext.Provider>;
}
