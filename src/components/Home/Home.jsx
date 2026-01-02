import styles from "./Home.module.css";
import { api } from "../../api";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PostItem from "../PostItem/PostItem";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [searchParams] = useSearchParams();
  const [error, setError] = useState(null);
  const filter = searchParams.get("filter");

  useEffect(() => {
    async function fetchPosts() {
      try {
        setPosts(await api.posts.getAll());
      } catch (err) {
        setError(err.message);
      }
    }

    fetchPosts();
  }, []);

  if (error) return <p>Error: {error}</p>;
  if (!posts) return <p>Loading...</p>;

  async function handlePublishToggleClick(postId) {
    const post = posts.find((post) => post.id === postId);
    try {
      const toggledPost = await api.posts.edit(postId, {
        isPublished: !post.isPublished,
      });
      const newPosts = posts.map((post) => {
        return post.id === postId ? toggledPost : post;
      });
      setPosts(newPosts);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeletePost(postId) {
    try {
      await api.posts.delete(postId);

      const newPosts = posts.filter((post) => post.id !== postId);
      setPosts(newPosts);
    } catch (err) {
      setError(err.message);
    }
  }

  let filteredPosts;
  if (filter === "unpublished")
    filteredPosts = posts.filter((post) => !post.isPublished);
  else if (filter === "published")
    filteredPosts = posts.filter((post) => post.isPublished);
  else filteredPosts = posts;

  filteredPosts.sort((a, b) => b.createdAt - a.createdAt);
  return (
    <div>
      <h1 className={styles.title}>Home</h1>
      <ul className={styles.list}>
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => {
            return (
              <PostItem
                post={post}
                key={post.id}
                onPublishToggleClick={handlePublishToggleClick}
                onDeleteClick={handleDeletePost}
              />
            );
          })
        ) : (
          <p className={styles.empty}>Post list is empty</p>
        )}
      </ul>
    </div>
  );
}
