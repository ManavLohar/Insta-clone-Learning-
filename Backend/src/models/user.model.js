import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    username: {
      type: String,
      unique: [true, "Username is already exists!"],
      required: [true, "Username is required!"],
    },
    email: {
      type: String,
      unique: [true, "Email is already exists!"],
      required: [true, "Email is required!"],
    },
    password: {
      type: String,
      required: [true, "Password is required!"],
      select: false,
    },
    bio: String,
    profileImage: {
      type: String,
      default: "https://ik.imagekit.io/hxftqwaja/defaultImgProfile.avif",
    },
  },
  {
    timestamps: true,
  },
);

export const UserModel = new model("user", userSchema);
