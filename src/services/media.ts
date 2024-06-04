import axios from "axios";

import Media from "../components/media/Media";

export async function fetchMediaList(): Promise<Media[]> {
  try {
    const res = await axios.get("/api/media");
    return res.data;
  } catch (error) {
    console.error("Error fetching media list:", error);
    throw error;
  }
}

export async function fetchMedia(id: number): Promise<File> {
  if (id || id !== -1) {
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
      throw error;
    }
  } else {
    throw new Error("Invalid media ID");
  }
}
