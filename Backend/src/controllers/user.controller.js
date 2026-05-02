import { FollowModel } from "../models/follow.model.js";

export async function followController(req, res) {
  const followerId = req.user.id;
  const followeeId = req.params.userId;
  if (followerId === followeeId) {
    return res.status(400).json({ message: "You cannot follow yourself!" });
  }
  const isAlreadyFollowing = await FollowModel.findOne({
    follower: followerId,
    followee: followeeId,
  });
  if (isAlreadyFollowing) {
    return res.status(400).json({
      message: "You are already following this user!",
      isAlreadyFollowing,
    });
  }
  const followRecord = await FollowModel.create({
    follower: followerId,
    followee: followeeId,
  });
  res.status(201).json({ message: "You are now following!", followRecord });
}


export async function unfollowController(req, res) {
  const followerId = req.user.id;
  const followeeId = req.params.userId;
  const isUserFollowing = await FollowModel.findOne({
    follower: followerId,
    followee: followeeId,
  });
  if (!isUserFollowing) {
    return res.status(400).json({
      message: "Your are not following this user!",
    });
  }
  await FollowModel.findOneAndDelete({
    follower: followerId,
    followee: followeeId,
  });
  res.status(200).json({ message: "You have unfollowed this user!" });
}

export async function acceptFollowRequestController(req, res) {
  const follower = req.user.id;
  const followee = req.params.userId;
  const followRequest = await FollowModel.findOne({
    follower,
    followee,
  });
  if (!followRequest) {
    return res.status(404).json({
      message: "Follow request not found!",
    });
  }
  if (followRequest.status !== "pending") {
    return res.status(400).json({
      message: `You have already ${followRequest.status} this follow request!`,
    });
  }
  followRequest.status = "accepted";
  await followRequest.save();
  return res.status(200).json({
    message: "Follow request accepted successfully!",
    followRequest,
  });
}

export async function getFollowerController(req, res) {
  try {
    const userId = req.user.id;
    const follower = await FollowModel.find({
      followee: userId,
    }).populate("follower");
    return res.status(200).json({
      follower,
    });
  } catch (error) {
    throw error;
  }
}

export async function getFollowingController(req, res) {
  try {
    const userId = req.user.id;
    const following = await FollowModel.find({
      follower: userId,
    }).populate("followee");
    return res.status(200).json({
      following,
    });
  } catch (error) {
    throw error;
  }
}

export async function getOtherUsers(req, res) {
  try {
  } catch (error) {
    throw error;
  }
}
