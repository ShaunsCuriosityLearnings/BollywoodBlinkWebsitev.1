import express from "express"
import { deletingComments, getpostsComments, postingComments } from "../controllers/comments_controller.js"

const router = express.Router()

//Sorting Adding, getting and deleting comments.

router.get("/:postId", getpostsComments)
router.post("/:postId", postingComments)
router.delete("/:id", deletingComments)


export default router;