import ImageKit from "imagekit";
import Post from "../models/posts_models.js";
import User from "../models/user_models.js";
import { populate } from "dotenv";

export const getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 2;

    let query = {};

    const cat = req.query.cat;
    const author = req.query.author;
    const searchquery = req.query.search || req.query.searchquery;
    const sortquery = req.query.sort;
    const featured = req.query.featured;

    // category filter
    if (cat) {
      query.category = cat;
    }

    // search filter
    if (searchquery) {
      query.title = { $regex: searchquery, $options: "i" };
    }

    // author filter
    if (author) {
      const user = await User.findOne({ username: author }).select("_id");
      if (!user) {
        return res.status(404).json("User Not Found");
      }
      query.user = user._id;
    }

    // featured filter
    if (featured) {
      query.isFeatured = true;
    }

    // sorting
    let sortObj = { createdAt: -1 };
    if (sortquery) {
      switch (sortquery) {
        case "newest":
          sortObj = { createdAt: -1 };
          break;
        case "oldest":
          sortObj = { createdAt: 1 };
          break;
        case "popular":
          sortObj = { visit: -1 };
          break;
        case "trending":
          sortObj = { visit: -1 };
          query.createdAt = {
            $gte: new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
          };
          break;
        default:
          break;
      }
    }

    const posts = await Post.find(query)
      .populate("user", "username")
      .sort(sortObj)
      .limit(limit)
      .skip((page - 1) * limit);

    const totalPosts = await Post.countDocuments(query);
    const hasMore = page * limit < totalPosts;

    res.status(200).json({ posts, hasMore });
  } catch (err) {
    console.error("❌ getPosts error:", err);
    res.status(500).json("Internal server error");
  }
};

export const getPost = async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug });
  res.status(200).json(post);
};

export const createPost = async (req, res) => {
  const clerkUserId = req.auth().userId;

  console.log(req.headers);

  if (!clerkUserId && req.body.user) {
    clerkUserId = req.body.user;
  }

  if (!clerkUserId) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  const user = await User.findOne({ clerkUserId });

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  // Slug logic
  let slug = req.body.title.replace(/ /g, "-").toLowerCase();
  let existingPost = await Post.findOne({ slug });
  let counter = 2;

  while (existingPost) {
    slug = `${slug}-${counter}`;
    existingPost = await Post.findOne({ slug });
    counter++;
  }

  const newPost = new Post({
    user: user._id,
    slug,
    ...req.body,
  });

  const post = await newPost.save();
  res.status(201).json(post);
};

const imagekit = new ImageKit({
  urlEndpoint: process.env.IK_URL_ENDPOINT,
  publicKey: process.env.IK_PUBLIC_KEY,
  privateKey: process.env.IK_PRIVATE_KEY,
});

export const uploadAuth = async (req, res) => {
  try {
    const result = imagekit.getAuthenticationParameters();
    res.json(result); // ✅ use res.json
  } catch (err) {
    console.error("ImageKit auth error:", err);
    res.status(500).json({ message: "ImageKit auth failed" });
  }
};

export const featurePost = async (req, res) => {
  try {
    const postId = req.body.postId;
    const { userId: clerkUserId, sessionClaims } = req.auth();

    if (!clerkUserId) {
      return res.status(401).json("Not authenticated!");
    }

    const role = sessionClaims?.metadata?.role || "user";
    console.log("Role from sessionClaims:", role);

    if (role === "admin") {
      return res.status(403).json("You cannot feature posts!");
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json("There is no post");
    }

    const isFeatured = post.isFeatured;

    const updatedPost = await Post.findByIdAndUpdate(
      postId,
      { isFeatured: !isFeatured },
      { new: true }
    );

    res.status(200).json(updatedPost);
  } catch (error) {
    console.error("❌ Feature Post Error:", error);
    res.status(500).json("Internal server error");
  }
};

// Skipping the Confendentiality of Deleting the  post by the user. wat: 3:14:59
export const deletePost = async (req, res) => {
  try {
    // Get auth data from Clerk
    const { userId: clerkUserId, sessionClaims } = req.auth();

    if (!clerkUserId) {
      return res.status(401).json("Not authenticated!");
    }

    // Role from Clerk metadata (default to "user")
    const role = sessionClaims?.metadata?.role || "user";

    if (role === "admin") {
      await Post.findByIdAndDelete(req.params.id);
      return res.status(200).json("Post has been deleted");
    }

    // Find user in Mongo
    const user = await User.findOne({ clerkUserId });
    if (!user) return res.status(404).json("User not found");

    // Ensure post belongs to the user
    const deletedPost = await Post.findOneAndDelete({
      _id: req.params.id,
      user: user._id,
    });

    if (!deletedPost) {
      return res.status(403).json("You can delete only your posts!");
    }
    res.status(200).json("Post has been deleted");
  } catch (error) {
    console.error("❌ Delete Post Error:", error);
    res.status(500).json("Internal server error in deletePost");
  }
};
