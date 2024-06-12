import axios from "axios";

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
  