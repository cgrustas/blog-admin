import { useParams } from "react-router";
import { api } from "../../api";
import { useState, useEffect } from "react";
import Comment from "../Comment/Comment";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    async function fetchPost() {
      setPost(await api.posts.getById(id));
    }

    fetchPost();
  }, [id]);

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <section>
        <h1>{post.title}</h1>
        <div>
          <span>{post.author.username}</span>
          <time dateTime={post.createdAt.toISOString()}>
            {post.createdAt.toLocaleDateString()}
          </time>
          <span>{post.isPublished ? "Published" : "Unpublished"}</span>
        </div>
        <p>{post.content}</p>
      </section>
      <section>
        {post.comments.map((comment) => (
          <Comment comment={comment} key={comment.id} />
        ))}
      </section>
    </div>
  );
}
