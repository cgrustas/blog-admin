import styles from "./Comment.module.css";

export default function Comment({ comment, onEditClick, onDeleteClick }) {
  return (
    <article className={styles.comment}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.author}>{comment.author.username}</span>
          <time className={styles.date} dateTime={comment.createdAt.toISOString()}>
            {comment.createdAt.toLocaleDateString()}
          </time>
        </div>
        <div className={styles.actions}>
          <button className={styles.button} onClick={() => onEditClick(comment.id)}>
            Edit
          </button>
          <button
            className={`${styles.button} ${styles.delete}`}
            onClick={() => onDeleteClick(comment.id)}
          >
            Delete
          </button>
        </div>
      </div>
      <p>{comment.content}</p>
    </article>
  );
}
