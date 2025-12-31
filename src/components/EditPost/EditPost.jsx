import { useNavigate } from "react-router-dom";
import { api } from "../../api";
import PostForm from "../PostForm/PostForm";

export default function UpdatePost() {
  const navigate = useNavigate();

  async function handleUpdate(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get("title");
    const content = formData.get("content");

    await api.posts.edit({
      title,
      content,
    });
    navigate("/");
  }

  return <PostForm onSubmit={handleUpdate} />;
}
