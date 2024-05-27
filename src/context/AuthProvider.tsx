import { useEffect, useState, ReactNode } from "react";
import { useNavigate } from "react-router-dom";

import CircularProgress from '@mui/material/CircularProgress';

import { checkAuth } from "../services/auth";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const authenticate = async () => {
      const authStatus = await checkAuth();
      setIsAuthenticated(authStatus);
    };

    authenticate();
  }, []);

  useEffect(() => {
    if (isAuthenticated === false) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  if (isAuthenticated === null) {
    return (
      <div className="h-full flex items-center justify-center">
          <CircularProgress color="secondary"  />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
