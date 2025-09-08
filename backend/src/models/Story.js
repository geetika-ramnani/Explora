import mongoose from "mongoose";

const storySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    story: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    visitedLocation: { type: [String], default: [] },
    isFavourite: { type: Boolean, default: false },
    createdOn: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const Story = mongoose.model("Story", storySchema);
