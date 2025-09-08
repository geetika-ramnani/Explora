import React, { useState, useEffect } from 'react';
import Navbar from '../../components/inputs/Navbar';
import TravelStoryCard from '../../components/inputs/cards/TravelStoryCard';
import AddStoryForm from '../../components/inputs/cards/AddStoryForm';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';

function Home() {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [allStories, setAllStories] = useState([]);

  const getUserInfo = async () => {
    try {
      const response = await axiosInstance.get('/get-user');
      if (response.data && response.data.user) {
        setUserInfo(response.data.user);
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        localStorage.clear();
        navigate('/login');
      }
    }
  };

  const getAllTravelStories = async () => {
    try {
      const response = await axiosInstance.get('/get-all-stories');
      if (response.data && response.data.stories) {
        setAllStories(response.data.stories);
      }
    } catch (error) {
      console.log('An unexpected error occurred. Please try again.');
    }
  };

  const updateIsFavourite = async (storyData) => {
    const storyId = storyData._id;

    try {
      const response = await axiosInstance.put(`/update-is-favourite/${storyId}`, {
        isFavourite: !storyData.isFavourite,
      });

      if (response.data && response.data.story) {
        console.log('Story Updated Successfully');
        getAllTravelStories();
      }
    } catch (error) {
      console.log('An unexpected error occurred. Please try again.');
    }
  };

  const handleCreated = () => {
    getAllTravelStories();
  };

  const handleEdit = (story) => {
    console.log('Edit story:', story);
  };

  const handleViewStory = (story) => {
    console.log('View story:', story);
  };

  useEffect(() => {
    getUserInfo();
    getAllTravelStories();
  }, []);

  return (
    <div>
      <Navbar userInfo={userInfo} />
      <div className="container mx-auto py-10">
        <AddStoryForm onCreated={handleCreated} />
        {allStories.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {allStories.map((story, index) => (
              <TravelStoryCard
                key={index}
                title={story.title}
                imageUrl={story.imageUrl}
                createdOn={story.createdOn}
                story={story.story}
                visitedLocation={story.visitedLocation}
                isFavourite={story.isFavourite}
                onEdit={() => handleEdit(story)}
                onClick={() => handleViewStory(story)}
                onFavouriteClick={() => updateIsFavourite(story)}
              />
            ))}
          </div>
        ) : (
          <p>No travel stories found.</p>
        )}
      </div>
    </div>
  );
}

export default Home;