import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: String,
    imageUrl: String,

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    likes: {
  type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  default: [],
},
comments: {
  type: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      username: { type: String },
      text: String,
      createdAt: { type: Date, default: Date.now },
    },
  ],
  default: [],
},

  },
  { timestamps: true }
);

export default mongoose.model("Post", postSchema);
