import React, { useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

const AddStoryForm = ({ onCreated }) => {
  const [title, setTitle] = useState("");
  const [story, setStory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [visitedLocation, setVisitedLocation] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) {
      setError("Title is required");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const payload = {
        title,
        story,
        imageUrl,
        visitedLocation
      };
      const res = await axiosInstance.post("/create-story", payload);
      if (res.data?.story) {
        setTitle("");
        setStory("");
        setImageUrl("");
        setVisitedLocation("");
        if (onCreated) onCreated(res.data.story);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create story");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg p-4 border mb-6">
      <h3 className="text-lg font-semibold mb-3">Add New Story</h3>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <input
          type="text"
          placeholder="Title"
          className="input-box border border-gray-300 rounded p-2 w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL (optional)"
          className="input-box border border-gray-300 rounded p-2 w-full"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
      </div>
      <textarea
        placeholder="Your story..."
        className="input-box border border-gray-300 rounded p-2 w-full mb-3"
        rows="4"
        value={story}
        onChange={(e) => setStory(e.target.value)}
      />
      <input
        type="text"
        placeholder="Visited locations (comma separated)"
        className="input-box border border-gray-300 rounded p-2 w-full mb-3"
        value={visitedLocation}
        onChange={(e) => setVisitedLocation(e.target.value)}
      />
      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary py-2 px-4 text-white bg-primary rounded"
      >
        {loading ? "Saving..." : "Add Story"}
      </button>
    </form>
  );
};

export default AddStoryForm;
