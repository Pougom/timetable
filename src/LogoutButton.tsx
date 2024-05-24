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
        return;
      }
    } catch (error) {
      console.error("Logout error:", error);
      alert("Logout error!");
    }
  }

  return (
    <Button
      variant="contained"
      className="w-full"
      onClick={handleLogout}
    >
      Logout
    </Button>
  );
}
