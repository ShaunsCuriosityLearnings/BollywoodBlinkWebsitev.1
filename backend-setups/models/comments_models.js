import mongoose from "mongoose";

const { Schema } = mongoose;

const commentsSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    post: {
      type: Schema.Types.ObjectId,
      ref: "Post", // should match the name you used in posts model
      required: true,
    },

    desc: {
      type: String,
      required: true,
    },

    email: {
      type: String,
    },

    img: {
      type: String,
    },

    linkedposts: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Comment", commentsSchema);
