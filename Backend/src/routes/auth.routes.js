import express from "express";
import {
  userLogin,
  userRegister,
  getMeController,
} from "../controllers/auth.controller.js";
import { identifyUser } from "../middlewares/auth.middlewares.js";

const router = express.Router();

router
  .post("/register", userRegister)
  .post("/login", userLogin)
  .get("/get-me", identifyUser, getMeController);

export const authRouter = router;
