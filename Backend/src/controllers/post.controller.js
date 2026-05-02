import ImageKit, { toFile } from "@imagekit/nodejs";
import jwt from "jsonwebtoken";
import { PostModel } from "../models/post.model.js";
import { LikeModel } from "../models/like.model.js";

export async function postController(req, res) {
  const { caption } = req.body;
  const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  });
  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "insta-clone-posts",
  });
  const post = await PostModel.create({
    caption: caption,
    imgUrl: file.url,
    user: req.user.id,
  });
  return res.status(201).json({
    message: "Post created successfully!",
    post,
  });
}

export async function getPostController(req, res) {
  const userId = req.user.id;
  const posts = await PostModel.find({ user: userId });
  return res.status(200).json({
    message: "Posts fetched successfully!",
    posts,
  });
}

export async function getPostDetailsController(req, res) {
  const { postId } = req.params;
  const userId = req.user.id;
  const post = await PostModel.findById(postId);
  if (!post) {
    return res.status(404).json({
      message: "Post not found!",
    });
  }
  const isValidUser = post.user.toString() === userId;
  if (!isValidUser) {
    return res.status(403).json({
      message: "Forbidden content!",
    });
  }
  return res.status(200).json({
    message: "Post fetched successfully!",
    post,
  });
}

export async function likeUnlikeController(req, res) {
  const { postId } = req.params;
  const userId = req.user.id;
  const post = await PostModel.findById(postId);
  if (!post) {
    return res.status(404).json({
      message: "Post not found!",
    });
  }
  const isAlreadyLiked = await LikeModel.findOne({
    post: postId,
    user: userId,
  });
  if (isAlreadyLiked) {
    await LikeModel.findByIdAndDelete(isAlreadyLiked._id);
    return res.status(200).json({
      message: "Post unliked successfully!",
    });
  }
  const like = await LikeModel.create({
    post: postId,
    user: userId,
  });
  return res.status(201).json({
    message: "Post liked successfully!",
    like,
  });
}

export async function getFeedController(req, res) {
  const user = req.user;
  const posts = await Promise.all(
    (await PostModel.find().populate("user").lean().sort({ _id: -1 })).map(
      async (post) => {
        const isLiked = await LikeModel.findOne({
          email: user.email,
          post: post._id,
        });
        post.isLiked = !!isLiked;
        return post;
      },
    ),
  );

  res.status(200).json({
    message: "Post fetched successfully!",
    posts,
  });
}
