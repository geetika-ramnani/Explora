import express from "express";
import { authenticate } from "../middleware/auth.js";
import { Story } from "../models/Story.js";

const router = express.Router();

// Create a new story
router.post("/create-story", authenticate, async (req, res) => {
  try {
    const { title, story, imageUrl, visitedLocation } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const normalizedVisited = Array.isArray(visitedLocation)
      ? visitedLocation
      : typeof visitedLocation === "string" && visitedLocation.length > 0
      ? visitedLocation.split(",").map((s) => s.trim()).filter(Boolean)
      : [];

    const newStory = await Story.create({
      userId: req.userId,
      title,
      story: story || "",
      imageUrl: imageUrl || "",
      visitedLocation: normalizedVisited
    });

    res.status(201).json({ story: newStory });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get all stories for the authenticated user
router.get("/get-all-stories", authenticate, async (req, res) => {
  try {
    const stories = await Story.find({ userId: req.userId }).sort({ createdOn: -1 });
    res.json({ stories });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Toggle favourite flag
router.put("/update-is-favourite/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { isFavourite } = req.body;
    const story = await Story.findOneAndUpdate(
      { _id: id, userId: req.userId },
      { $set: { isFavourite: !!isFavourite } },
      { new: true }
    );
    if (!story) {
      return res.status(404).json({ message: "Story not found" });
    }
    res.json({ story });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
