import express from "express";
const router = express.Router();
import {
  postController,
  getPostController,
  getPostDetailsController,
  getFeedController,
  likeUnlikeController,
} from "../controllers/post.controller.js";
import multer from "multer";
import { identifyUser } from "../middlewares/auth.middlewares.js";
const upload = multer({ storage: multer.memoryStorage() });

router
  .post("/", upload.single("imgUrl"), identifyUser, postController)
  .get("/", identifyUser, getPostController)
  .get("/details/:postId", identifyUser, getPostDetailsController)
  .post("/likeUnlike/:postId", identifyUser, likeUnlikeController)
  .get("/feed", identifyUser, getFeedController);

export const postRouter = router;
