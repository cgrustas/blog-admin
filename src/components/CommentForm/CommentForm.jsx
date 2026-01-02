import styles from "./CommentForm.module.css";

export default function CommentForm({ content, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="content">What are your thoughts?</label>
        <textarea
          name="content"
          id="content"
          defaultValue={content}
          className={styles.textarea}
        ></textarea>
      </div>
      <button className={styles.button}>Respond</button>
    </form>
  );
}
