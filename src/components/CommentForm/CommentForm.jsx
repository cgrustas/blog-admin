export default function CommentForm({ content, onSubmit }) {
  return (
    <div>
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="content">What are your thoughts?</label>
          <textarea
            name="content"
            id="content"
            defaultValue={content}
          ></textarea>
        </div>
        <button>Respond</button>
      </form>
    </div>
  );
}
