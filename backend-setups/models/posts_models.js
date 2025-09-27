import mongoose from "mongoose";

const { Schema } = mongoose;

const postSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId, 
      ref: "User",
      required: true,
    },

    img: {
      type: String,
    },

    title: {
      type: String,
      required: true,
      unique: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    desc: {
      type: String,
    },
    
    category: {
      type: String,
      default: "general",
    },

    content: {
      type: String,
      required: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    visit: {
      type: Number, // visit should be a number, not Boolean
      default: 0,
    },

    linkedposts: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

// Correct export
export default mongoose.model("Posts", postSchema);
