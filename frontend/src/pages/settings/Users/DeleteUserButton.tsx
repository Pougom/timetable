import { Button } from "@mui/material";
import axios from "axios";
import { useMessage } from "../../../context/MessageProvider";

export default function DeleteUserButton({ userId, disabled }: { userId: number; disabled?: boolean }) {
  const { showMessage } = useMessage();

  const handleDelete = async () => {
    try {
      const response = await axios.delete(`/api/user/${userId}`);

      showMessage(response.data.message, "success");
      window.location.reload();
    } catch (err) {
      showMessage("Fehler beim Löschen.", "error");
    }
  };

  return (
    <Button variant="contained" disabled={disabled} color="error" onClick={handleDelete}>
      Delete
    </Button>
  );
}
