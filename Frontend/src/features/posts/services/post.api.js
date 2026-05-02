import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/posts",
  withCredentials: true,
});

export async function getFeed() {
  try {
    const response = await api.get("/feed");
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function createPost(file, caption) {
  const formData = new FormData();
  formData.append("imgUrl", file);
  formData.append("caption", caption);
  try {
    const response = await api.post("/", formData);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function likeUnlikePost(postId) {
  try {
    const response = await api.post(`/likeUnlike/${postId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}
