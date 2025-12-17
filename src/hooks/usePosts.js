import { useEffect, useState } from "react";

export default function usePosts() {
  const [posts, setPosts] = useState(() => {
    return JSON.parse(localStorage.getItem("scheduledPosts")) || [];
  });

  useEffect(() => {
    localStorage.setItem("scheduledPosts", JSON.stringify(posts));
  }, [posts]);

  return { posts, setPosts };
}
