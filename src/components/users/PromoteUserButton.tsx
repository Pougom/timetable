import { Button } from "@mui/material";
import axios from "axios";

export default function PromoteUser({ userId }: { userId: number }) {
  const handlePromote = async () => {
    try {
      const response = await axios.post(`/api/user/promote/${userId}`);
      alert(response.data.message);
    } catch (error) {
      alert("Error promoting user");
    }
  };

  return (
    <Button variant="contained" className="min-w-fit" color="warning" onClick={handlePromote}>
      Delete
    </Button>
  );
}
