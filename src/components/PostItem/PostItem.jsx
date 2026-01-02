import { Link } from "react-router-dom";
import styles from "./PostItem.module.css";

export default function PostItem({
  post,
  onPublishToggleClick,
  onDeleteClick,
}) {
  return (
    <li>
      <article className={styles.card}>
        <h2 className={styles.title}>{post.title}</h2>
        <time className={styles.date} dateTime={post.createdAt.toISOString()}>
          {post.createdAt.toLocaleDateString()}
        </time>
        <div className={styles.actions}>
          <button
            className={`${styles.button} ${styles.publish}`}
            onClick={() => onPublishToggleClick(post.id)}
          >
            {post.isPublished ? "Unpublish" : "Publish"}
          </button>
          <Link to={`/posts/${post.id}`} className={styles.button}>
            View
          </Link>
          <Link to={`/posts/${post.id}/edit`} className={styles.button}>
            Edit
          </Link>
          <button
            className={`${styles.button} ${styles.delete}`}
            onClick={() => onDeleteClick(post.id)}
          >
            Delete
          </button>
        </div>
      </article>
    </li>
  );
}
