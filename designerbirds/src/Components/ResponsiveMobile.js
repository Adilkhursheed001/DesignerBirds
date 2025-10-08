import React, { useState, useRef, useEffect } from 'react';
import '../ResponsiveMobile.css';
import video1 from '../assets/Vedio/grocery.mp4';
import video2 from '../assets/Vedio/realestate.mp4';

const services = [
  { name: 'Real Estate', video: video1 },
  { name: 'Shopping Mall', video: video2 },
  { name: 'Meat Shops', video: video1 },
  { name: 'Grocery Shops', video: video2 },
  { name: 'Bakeries', video: video1 },
  { name: 'Fashion', video: video2 },
  { name: 'Jewelleries', video: video1 },
  { name: 'Hospital', video: video2 },
  { name: 'FMCG', video: video1 },
  { name: 'Education', video: video2 },
  { name: 'Pet Shop', video: video1 },
];

const MobileVideoComponent = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef(null);
  
   
  

  
  

  const handleVideoEnd = () => {
    // Move to the next video, or loop back to the first one
    setCurrentIndex((prevIndex) => (prevIndex + 1) % services.length);
  };
   

  

  useEffect(() => {
    
      videoRef.current.pause(); 
      videoRef?.current?.load();
      var isPlaying = videoRef.current.currentTime > 0 && !videoRef.current.paused && !videoRef.current.ended
      && videoRef.current.readyState > videoRef.current.HAVE_CURRENT_DATA;
      if (!isPlaying) {
        videoRef.current.load();
      }
    
    // Reload the new video
  
    //  videoRef.current?.play();
    return () => {
      // Pause video when unmounting
      if (videoRef && videoRef.current) {
         
          videoRef.current.pause();      
        }
    };

  }, [currentIndex]);



  return (
    <div className="video-container">
      {/* Video Player */}
      <video
        ref={videoRef}
        className="video-frame"
        muted
        autoPlay
        onEnded={handleVideoEnd}
      >
        <source src={services[currentIndex].video} type="video/mp4" />
      </video>

      {/* Service Name Display */}
      <div className="service-name">
        {services[currentIndex].name}
      </div>
    </div>
  );
};

export default MobileVideoComponent;
