import React, { useState, useRef, useEffect } from 'react';
import '../VedioComponent.css'; // Styling
import vedio1 from '../assets/Vedio/grocery.mp4';
import vedio2 from '../assets/Vedio/realestate.mp4';

const services = [
  { name: 'Real Estate', video: vedio1 },
  { name: 'Shopping Mall', video: vedio2 },
  { name: 'Meat Shops', video: vedio1 },
  { name: 'Grocery Shops', video: vedio2 },
  { name: 'Bakeries', video: vedio1 },
  { name: 'Fashion', video: vedio2 },
  { name: 'Jewelleries', video: vedio1 },
  { name: 'Hospital', video: vedio2 },
  { name: 'Fmcg', video: vedio1 },
  { name: 'Education', video: vedio2 },
  { name: 'Pet shop', video: vedio1 },
];

const VideoComponent = () => {
  const [currentVideo, setCurrentVideo] = useState(services[0].video);
  const [isFading, setIsFading] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    videoRef.current?.play(); // Automatically play the default video on load
  }, []);

  

  const handleMouseEnter = (videoSrc) => {
    if (videoSrc !== currentVideo) {
    //   setIsFading(true); // Trigger fade-out
      setTimeout(() => {
        setCurrentVideo(videoSrc); // Change the video source
        // setIsFading(false); // Trigger fade-in
        videoRef.current?.load();
        // videoRef.current?.play();
      },); // Match the duration with CSS transition
    }
  };

//   const handleVideoEnd = () => {
//     videoRef.current?.play(); // Replay if still hovering
//   };

  return (
    <div className="video-container">
      <video
        ref={videoRef}
        className={`video-frame ${isFading ? 'fade' : ''}`}
        // onEnded={handleVideoEnd}
        muted
        loop
        autoPlay
      >
        <source src={currentVideo} type="video/mp4" />
      </video>

      <div className="services-list">
        {services.map((service) => (
          <div
            key={service.name}
            className={`service-item ${service.name === 'Fashion' ? 'special-margin' : ''}`}
            onMouseEnter={() => handleMouseEnter(service.video)}
          > 
            {service.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoComponent;
