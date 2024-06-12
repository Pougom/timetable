import { Button } from "@mui/material";
import axios from "axios";

export default function DeleteUserButton({ userId, disabled }: { userId: number; disabled?: boolean }) {
  const handleDelete = async () => {
    try {
      const response = await axios.delete(`/api/users/${userId}`);
      alert(response.data.message);
      window.location.reload();
    } catch (err) {
      alert("Fehler beim Löschen.");
    }
  };

  return (
    <Button variant="contained" disabled={disabled} color="error" onClick={handleDelete}>
      Delete
    </Button>
  );
}
