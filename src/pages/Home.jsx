import React, { useEffect, useState } from 'react';
import VideoCard from '../components/VideoCard';
import { FilterBar } from '../components/Filterbar';
import SkeletonCard from '../components/SkeletonCard';
import axios from 'axios';
import { Container } from 'lucide-react';

const Home = ({ isOpen }) => {
  const [data, setData] = useState([]);
  const [finalData, setFinalData] = useState([])
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

//   useEffect(() => {
//   const fetchVideos = async () => {
//     try {
//       setIsLoading(true); // Start loading
//       const res = await axios.get('/api/videos');
      
//       // FIX 1: Use setData (not setVideos) and target res.data.videos
//       const videoArray = res.data.videos || [];
//       setData(videoArray);
      
//       setError(null);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to load videos. Check your backend.");
//     } finally {
//       // FIX 2: You MUST set this to false so the Skeletons disappear
//       setIsLoading(false); 
//     }
//   };

//   fetchVideos();
// }, []);

  const fetchDataFromBE = async () => {
  try {
    setIsLoading(true);

    const res = await axios.get('/api/videos');
    setData(res.data.videos || []);
    setFinalData(res.data.videos || []);

  } catch (err) {
    console.error("failed to get video", err);
    setError("Failed to load videos");
  } finally {
    setIsLoading(false);
  }
};

useEffect(() => {
  fetchDataFromBE();
}, []);

  

  


  return (
    <div className={`flex-1 bg-black !w-full min-h-screen overflow-x-hidden transition-all duration-300 ${isOpen ? 'pl-4' : 'pl-1'}`}>
      <FilterBar isOpen={isOpen} />
      
      <div className={`
        p-4 grid gap-x-4 gap-y-8
        ${isOpen 
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        }
      `}>
        
        {/* --- CONDITIONAL RENDERING LOGIC --- */}

        {isLoading ? (
          // 1. Loading State: Show Skeletons
          [...Array(1)].map((_, i) => <SkeletonCard key={i} />)
        ) : error ? (
          // 2. Error State: Show error message
          <div className="col-span-full text-center py-20">
            <p className="text-gray-400 text-lg">{error}</p>
          </div>
        ) : finalData?.length > 0 ? (
          // 3. Success State: Map through real backend data
          
          data.map((video) => (
            <VideoCard 
              key={video._id || video.videoId} 
              video={{
                ...video,
                // Fallback for fields if your backend naming differs from VideoCard props
                videoId: video._id,
                uploadDate: video.createdAt ? new Date(video.createdAt).toLocaleDateString() : "Recently"
              }} 
            />
            ))
        
            
          
        ) : (
          // 4. Empty State: No videos found in DB
          <div className="col-span-full text-center py-20">
            <p className="text-gray-500 text-xl font-medium">No videos found.</p>
            <p className="text-gray-600 text-sm">Be the first to upload one!</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Home;



