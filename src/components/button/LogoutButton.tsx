import Button from "@mui/material/Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthProvider";

export default function LogoutButton() {
  const navigate = useNavigate();
  const { refreshAuthStatus } = useAuth();

  async function handleLogout() {
    try {
      const response = await axios.post("/api/logout");

      if (response.status === 200) {
        await refreshAuthStatus();
        navigate("/login");
      }
    } catch (error) {
      console.error("Logout error:", error);
      alert("Logout error!");
    }
    sessionStorage.clear();
    localStorage.clear();
  }

  return (
    <Button variant="contained" onClick={handleLogout}>
      Logout
    </Button>
  );
}
