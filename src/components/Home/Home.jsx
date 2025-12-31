// import classes from "./Home.module.css";
import { api } from "../../api";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PostNav from "../PostNav/PostNav";
import PostItem from "../PostItem/PostItem";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [searchParams] = useSearchParams();
  const filter = searchParams.get("filter"); // "all", "published", or "unpublished"

  useEffect(() => {
    async function fetchPosts() {
      setPosts(await api.posts.getAll());
    }

    fetchPosts();
  }, []);

  if (!posts) return <p>Loading...</p>;

  async function handlePublishToggleClick(postId) {
    const post = posts.find((post) => post.id === postId);
    const toggledPost = await api.posts.update(postId, {
      isPublished: !post.isPublished,
    });
    const newPosts = posts.map((post) => {
      return post.id === postId ? toggledPost : post;
    });

    setPosts(newPosts);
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
      <h1>Home</h1>
      <PostNav />
      <ul>
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => {
            return (
              <PostItem
                post={post}
                key={post.id}
                onPublishToggleClick={handlePublishToggleClick}
              />
            );
          })
        ) : (
          <p>Post list is empty</p>
        )}
      </ul>
    </div>
  );
}
