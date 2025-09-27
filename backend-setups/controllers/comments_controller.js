import Comments from "../models/comments_models.js";
import User from "../models/user_models.js";

export const getpostsComments = async (req, res) => {
  const comments = await Comments.find({ post: req.params.postId })
    .populate("user", "username img")
    .sort({ createdAt: -1 });
  res.json(comments);
};

export const postingComments = async (req, res) => {
  const clerkUserId = req.auth().userId;
  const postId = req.params.postId;

  if (!clerkUserId) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  const user = await User.findOne({ clerkUserId });

  const newComment = new Comments({
    ...req.body,
    user: user._id,
    post: postId,
  });

  const savedComment = await newComment.save();

  setTimeout(() => {
    res.status(201).json(savedComment);
  }, 3000);
};

export const deletingComments = async (req, res) => {
  try {
    console.log("🟢 DELETE COMMENT called");
    console.log("Params ID:", req.params.id);
    console.log("Auth object:", req.auth);

    const clerkUserId = req.auth()?.userId;
    const id = req.params.id;

    if (!clerkUserId) {
      console.log("❌ Not authenticated");
      return res.status(401).json("Not authenticated");
    }

    const role = req.auth()?.sessionClaims?.metadata?.role || "user";
    console.log("Role:", role);

    // Admin path
    if (role === "admin") {
      await Comments.findByIdAndDelete(id);
      console.log("✅ Admin deleted comment");
      return res.status(200).json("Comment has been deleted (admin)");
    }

    // Normal user path
    const user = await User.findOne({ clerkUserId });
    console.log("Found user:", user);

    if (!user) {
      console.log("❌ No user in DB for clerkUserId");
      return res.status(404).json("User not found");
    }

    const deletedComment = await Comments.findOneAndDelete({
      _id: id,
      user: user._id,
    });

    if (!deletedComment) {
      console.log("❌ User tried deleting someone else’s comment");
      return res.status(403).json("You can delete only your own comments");
    }

    console.log("✅ Comment deleted by user");
    res.status(200).json("Comment has been deleted successfully");
  } catch (error) {
    console.error("🔥 Error in deletingComments:", error);
    res.status(500).json("Internal server error in deletingComments");
  }
};
