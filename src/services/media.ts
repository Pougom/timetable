import axios from "axios";

export async function fetchMedia(id: number): Promise<File | null> {
  if (id === -1 || !id) return null;

  if (id) {
    try {
      const res = await axios.get(`/api/media/${id}`, {
        responseType: "blob",
      });
      const file = new File([res.data], res.headers["file-name"], {
        type: res.headers["content-type"],
      });
      return file;
    } catch (error) {
      console.error("Error fetching media:", error);
    }
  }
  return null;
}

export async function fetchMediaList() {
  try {
    const res = await axios.get("/api/media");
    return res.data;
  } catch (error) {
    console.error("Error fetching media list:", error);
  }
}
