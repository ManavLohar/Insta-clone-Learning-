import { Schema, model } from "mongoose";

const followSchema = new Schema(
  {
    follower: {
      ref: "user",
      type: Schema.Types.ObjectId,
      required: [true, "Follower is required!"],
    },
    followee: {
      ref: "user",
      type: Schema.Types.ObjectId,
      required: [true, "Followee is required!"],
    },
    status: {
      type: String,
      default: "pending",
      enum: {
        values: ["pending", "accepted", "rejected"],
        message: "Status must be either pending, accepted or rejected!",
      },
    },
  },
  { timestamps: true },
);

followSchema.index({ follower: 1, followee: 1 }, { unique: true });

export const FollowModel = model("follows", followSchema);
