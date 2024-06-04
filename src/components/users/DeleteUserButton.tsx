import { Button } from "@mui/material";
import axios from "axios";

export default function DeleteUserButton({ userId }: { userId: number }) {
  const handleDelete = async () => {
    try {
      const response = await axios.delete(`/api/user/${userId}`);
      alert(response.data.message);
    } catch (err) {
      alert("Fehler beim Löschen.");
    }
  };

  return (
    <Button variant="contained" className="min-w-fit" color="error" onClick={handleDelete}>
      Delete
    </Button>
  );
}
