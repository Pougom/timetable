import { createContext, ReactNode, useContext, useEffect, useState } from "react";

import LoadingPage from "../pages/LoadingPage";
import { checkAuth } from "../services/auth";

interface AuthContextType {
  isAuthenticated: boolean | null;
}

const AuthContext = createContext<AuthContextType>({ isAuthenticated: null });

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const authenticate = async () => {
      const authStatus = await checkAuth();
      setIsAuthenticated(authStatus);
    };

    authenticate();
  }, []);

  if (isAuthenticated === null) {
    return <LoadingPage />;
  }

  return <AuthContext.Provider value={{ isAuthenticated }}>{children}</AuthContext.Provider>;
}
