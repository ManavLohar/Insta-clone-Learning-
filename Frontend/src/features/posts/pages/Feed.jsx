import { useEffect } from "react";
import Post from "../components/Post";
import { usePost } from "../hooks/usePost";
import "../styles/feed.scss";
import Nav from "../../shared/Nav";
const Feed = () => {
  const {
    feed,
    handleGetFeed,
    loading,
    handleLikeUnlikePost,
    followers,
    handleGetFollowrs,
    following,
    handleGetFollowing,
    handleUnfollow,
  } = usePost();
  useEffect(() => {
    handleGetFeed();
    handleGetFollowrs();
    handleGetFollowing();
  }, []);

  if (loading || !feed) {
    return (
      <main>
        <h1>Feed is loading...</h1>
      </main>
    );
  }

  const handleUnfollowUser = async (userId) => {
    const response = await handleUnfollow(userId);
    handleGetFollowing();
    console.log(response);
  };

  return (
    <main className="feed-page">
      <Nav />
      <div className="feedBox">
        <div className="followFollowersContainer">
          <div className="followers">
            <h3>Followers ({followers?.length})</h3>
            <div className="users">
              {followers?.length < 0 ? (
                <span>There is no followers</span>
              ) : (
                followers?.map((follower, index) => (
                  <div key={index} className="user">
                    <div className="img-wrapper">
                      <img src={follower.follower.profileImage} alt="" />
                    </div>
                    <p>{follower.follower.username}</p>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="following">
            <h3>Following ({following?.length})</h3>
            <div className="users">
              {following?.length < 0 ? (
                <span>There is no followers</span>
              ) : (
                following?.map((follow, index) => (
                  <div key={index} className="user">
                    <div className="img-wrapper">
                      <img src={follow.followee.profileImage} alt="" />
                    </div>
                    <p>{follow.followee.username}</p>
                    <button
                      onClick={() => handleUnfollowUser(follow.followee._id)}
                      className="button primary-button"
                    >
                      Unfollow
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
        <div className="feed">
          <div className="posts">
            {feed.map((post, index) => (
              <Post
                key={index}
                user={post.user}
                post={post}
                handleLikeUnlikePost={handleLikeUnlikePost}
              />
            ))}
          </div>
        </div>
        <div className="otherUsers">
          <h3>Other users</h3>
        </div>
      </div>
    </main>
  );
};

export default Feed;
