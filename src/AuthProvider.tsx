import { useEffect, useState, ReactNode } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export async function checkAuth(): Promise<boolean> {
  try {
    const response = await axios.get("/api/checkAuth");
    if (response.status === 200 && response.data.authenticated) {
      return true;
    }
  } catch (error) {
    return false;
  }
  return false;
}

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
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
