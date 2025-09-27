import express from "express";
import { clerkwebhook } from "../controllers/webhook_controller.js";
import bodyParser from "body-parser";

const router = express.Router();

router.post(
  "/clerk",
  bodyParser.raw({ type: "application/json" }), // needed for Clerk verification
  clerkwebhook
);

export default router;
