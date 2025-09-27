// ✅ Load environment variables first
import dotenv from "dotenv";
dotenv.config();

// ✅ Core imports
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

// ✅ Routers & DB
import connectdb from "./lib/connectdb.js";
import postsRouter from "./routes/post_routes.js";
import userRouter from "./routes/user_routes.js";
import commentsRouter from "./routes/comments_routes.js";
import webHookRouter from "./routes/webhook_routes.js";

// ✅ ImageKit
import ImageKit from "imagekit";

// ✅ Helpers for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Initialize Express
const app = express();

// ✅ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ CORS (if needed)
import cors from "cors";
app.use(cors({
  origin: "https://boolywoodblink.com",
  credentials: true,
}));

// ✅ ImageKit instance (export if needed in controllers)
export const imagekit = new ImageKit({
  urlEndpoint: process.env.IK_URL_ENDPOINT,
  publicKey: process.env.IK_PUBLIC_KEY,
  privateKey: process.env.IK_PRIVATE_KEY,
});

// ✅ Routes
app.use("/posts", postsRouter);
app.use("/users", userRouter);
app.use("/comments", commentsRouter);
app.use("/webhook", webHookRouter);

// ✅ SSR example route (adjust as needed)
app.get("/posts/:id", async (req, res) => {
  try {
    const postId = req.params.id;
    // Implement this function to fetch post from DB
    const post = await fetchPostFromDB(postId);
    if (!post) return res.status(404).send("Post not found");

    res.send(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>${post.title} | Bollywood Blink</title>
          <meta name="description" content="${post.desc || ""}" />
          <meta name="keywords" content="${post.category || "bollywood, news"}" />
        </head>
        <body>
          <h1>"${post.title}"</h1>
          <p><strong>Category:</strong> "${post.category}"</p>
          <p><strong>Published:</strong> "${new Date(post.createdAt).toDateString()}"</p>

          <div>"${post.content}"</div>
        </body>
      </html>
    `);
  } catch (error) {
    console.error("SSR error:", error);
    res.status(500).send("Internal Server Error");
  }
});

// ✅ Serve React frontend
app.use(express.static(path.join(__dirname, "../client/build")));

//✅ Catch-all for React Router
 app.all('/{*any}', (req, res, next) => {
  res.sendFile(path.join(__dirname, "../client/build", "index.html"));
});

// ✅ Global error handling
app.use((error, req, res, next) => {
  console.error(error.stack);
  res.status(error.status || 500).json({
    message: error.message || "Something went wrong in index.js",
    status: error.status,
    stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
  });
});

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  await connectdb(); // Ensure DB connection
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
