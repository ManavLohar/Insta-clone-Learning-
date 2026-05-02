import { useContext } from "react";
import { PostContext } from "../post.context";
import { createPost, getFeed, likeUnlikePost } from "../services/post.api";
import { getFollowers, getFollowing, unfollow } from "../services/user.api";

export const usePost = () => {
  const {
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
  } = useContext(PostContext);
  const handleGetFeed = async () => {
    setLoading(true);
    const response = await getFeed();
    setFeed(response.posts);
    setLoading(false);
  };
  const handleCreatePost = async (imgUrl, caption) => {
    setLoading(true);
    await createPost(imgUrl, caption);
    handleGetFeed();
    setLoading(false);
  };
  const handleLikeUnlikePost = async (postId) => {
    const data = await likeUnlikePost(postId);
    handleGetFeed();
  };
  const handleGetFollowrs = async () => {
    const data = await getFollowers();
    setFollowers(data.follower);
  };
  const handleGetFollowing = async () => {
    const data = await getFollowing();
    setFollowing(data.following);
  };
  const handleUnfollow = async (userId) => {
    const data = await unfollow(userId);
    return data;
  };
  return {
    loading,
    post,
    feed,
    handleGetFeed,
    handleCreatePost,
    handleLikeUnlikePost,
    handleGetFollowrs,
    followers,
    handleGetFollowing,
    following,
    handleUnfollow,
  };
};
