import express from "express";
import {
  acceptFollowRequestController,
  followController,
  unfollowController,
  getFollowerController,
  getFollowingController,
} from "../controllers/user.controller.js";
import { identifyUser } from "../middlewares/auth.middlewares.js";
const router = express.Router();

router
  .post("/follow/:userId", identifyUser, followController)
  .post("/unfollow/:userId", identifyUser, unfollowController)
  .post(
    "/accept-follow-request/:userId",
    identifyUser,
    acceptFollowRequestController,
  )
  .get("/followers", identifyUser, getFollowerController)
  .get("/following", identifyUser, getFollowingController);

export const userRouter = router;
