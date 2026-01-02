import styles from "./PostForm.module.css";

export default function PostForm({ title, content, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          name="title"
          defaultValue={title}
          required
          className={styles.input}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="content">Content:</label>
        <textarea
          name="content"
          id="content"
          defaultValue={content}
          required
          className={`${styles.input} ${styles.textarea}`}
        ></textarea>
      </div>
      <button className={styles.button}>Save</button>
    </form>
  );
}
