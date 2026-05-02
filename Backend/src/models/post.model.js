import mongoose, { model, Schema } from "mongoose";

const postSchema = new Schema(
  {
    caption: {
      type: String,
      default: "",
    },
    imgUrl: {
      type: String,
      required: [true, "Image url is required for creating an post"],
    },
    user: {
      ref: "user",
      type: Schema.Types.ObjectId,
      required: [true, "User id is required for creating an post!"],
    },
  },
  {
    timestamps: true,
  },
);

export const PostModel = new model("post", postSchema);
