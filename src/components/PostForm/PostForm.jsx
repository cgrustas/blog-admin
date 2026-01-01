export default function PostForm({ title, content, onSubmit }) {
  return (
    <div>
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            defaultValue={title}
            required
          />
        </div>
        <div>
          <label htmlFor="content">Content:</label>
          <textarea
            name="content"
            id="content"
            defaultValue={content}
            required
          ></textarea>
        </div>
        <button>Save</button>
      </form>
    </div>
  );
}
