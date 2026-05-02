import { createContext, useState } from "react";

export const PostContext = createContext();

export function PostProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [post, setPost] = useState(null);
  const [feed, setFeed] = useState(null);
  const [followers, setFollowers] = useState(null);
  const [following, setFollowing] = useState(null);
  return (
    <PostContext.Provider
      value={{
        loading,
        setLoading,
        post,
        setPost,
        feed,
        setFeed,
        followers,
        setFollowers,
        following,
        setFollowing,
      }}
    >
      {children}
    </PostContext.Provider>
  );
}
