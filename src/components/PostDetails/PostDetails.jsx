import { useParams } from "react-router-dom";
import { api } from "../../api";
import { useState, useEffect } from "react";
import Comment from "../Comment/Comment";
import CommentForm from "../CommentForm/CommentForm";
import styles from "./PostDetails.module.css";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPost() {
      try {
        setPost(await api.posts.getById(id));
      } catch (err) {
        setError(err.message);
      }
    }

    fetchPost();
  }, [id]);

  if (error) return <p className={styles.error}>{error}</p>;
  if (!post) return <p className={styles.loading}>Loading...</p>;

  async function handleCreateComment(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const content = formData.get("content");

    try {
      const newComment = await api.comments.create(id, { content });
      const newPost = {
        ...post,
        comments: [...post.comments, newComment],
      };

      setPost(newPost);
      e.target.reset();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEditComment(commentId) {
    setEditingCommentId(commentId);
  }

  async function handleEditSubmit(e, commentId) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const content = formData.get("content");

    try {
      const newComment = await api.comments.edit(id, commentId, { content });

      const newComments = post.comments.map((comment) =>
        comment.id === commentId ? newComment : comment
      );

      const newPost = {
        ...post,
        comments: newComments,
      };

      setPost(newPost);
      setEditingCommentId(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteComment(commentId) {
    try {
      await api.comments.delete(id, commentId);
      const newComments = post.comments.filter(
        (comment) => comment.id !== commentId
      );
      setPost({ ...post, comments: newComments });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <section>
        <h1 className={styles.title}>{post.title}</h1>
        <div className={styles.meta}>
          <span>{post.author.username}</span>
          <time dateTime={post.createdAt.toISOString()}>
            {post.createdAt.toLocaleDateString()}
          </time>
          <span
            className={`${styles.status} ${post.isPublished ? styles.published : styles.unpublished}`}
          >
            {post.isPublished ? "Published" : "Unpublished"}
          </span>
        </div>
        <p className={styles.content}>{post.content}</p>
      </section>
      <section className={styles.commentsSection}>
        <h2 className={styles.commentsTitle}>Comments</h2>
        <CommentForm onSubmit={(e) => handleCreateComment(e)} />
        <div className={styles.commentsList}>
          {post.comments.map((comment) =>
            editingCommentId === comment.id ? (
              <CommentForm
                content={comment.content}
                key={comment.id}
                onSubmit={(e) => handleEditSubmit(e, comment.id)}
              />
            ) : (
              <Comment
                comment={comment}
                key={comment.id}
                onEditClick={handleEditComment}
                onDeleteClick={handleDeleteComment}
              />
            )
          )}
        </div>
      </section>
    </div>
  );
}
