// routes/postRoute.js
import express from "express";
import {
  getPost,
  getPosts,
  createPost,
  deletePost,
  uploadAuth,
  featurePost,
} from "../controllers/posts_controllers.js";
import increaseVisit from "../middlewares/increaseVisits.js";

const router = express.Router();
router.get("/upload-auth", uploadAuth);
router.get("/posts", getPosts);
router.get("/:slug", increaseVisit, getPost);
router.post("/newpost", createPost);
router.delete("/:id", deletePost);
router.patch("/feature", featurePost);

export default router;
