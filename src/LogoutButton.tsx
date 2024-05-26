import axios from "axios";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";

export default function LogoutButton() {
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      const response = await axios.post("/api/logout");

      if (response.status === 200) {
        alert("Logged out!");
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
