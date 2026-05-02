import { Schema, model } from "mongoose";

const likeSchema = new Schema(
  {
    post: {
      ref: "posts",
      type: Schema.Types.ObjectId,
      required: [true, "Post ID is required!"],
    },
    user: {
      ref: "users",
      type: Schema.Types.ObjectId,
      required: [true, "User ID is required!"],
    },
  },
  { timestamps: true },
);

likeSchema.index({ post: 1, user: 1 }, { unique: true });

export const LikeModel = new model("likes", likeSchema);
