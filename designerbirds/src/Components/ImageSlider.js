import React, { useEffect, useState } from "react";

const ImageSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false); // Tracks if video is playing
  const [videoZIndex, setVideoZIndex] = useState(0); // Track z-index for the iframe
  let slideTimer;

  // Go to next slide
  const goToNextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
     
    );
   
  };

  // Go to prev slide
  const goToPrevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  
  };

  // Load the YouTube API dynamically
  const loadYouTubeAPI = () => {
    if (!window.YT) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(script);
    }
  };

  useEffect(() => {
    loadYouTubeAPI();

    let player;

    const onYouTubeIframeAPIReady = () => {
      console.log('API is ready'); // Check if this logs
      if (window.YT && window.YT.Player) {
        player = new window.YT.Player("video-iframe", {
          events: {
            onStateChange: (event) => {
              if (event.data === window.YT.PlayerState.ENDED) {
                
                setIsVideoPlaying(false);
                goToNextSlide(); // Move to next slide after video ends
              } else if (event.data === window.YT.PlayerState.PLAYING) {
                console.log('vedio playing');
                setIsVideoPlaying(true);
              } else if (event.data === window.YT.PlayerState.PAUSED) {
                setIsVideoPlaying(false);

              }
            },
          },
        });
      }
    };
    
    if (!window.YT) {
      console.log('YouTube API not loaded');
    }


    if (window.YT) {
      onYouTubeIframeAPIReady();
    } else {
      window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
    }


    // Automatically switch to the next image every 2 seconds (or 24 seconds for video)
    // if (currentIndex < images.length) {
    //   const timeoutDuration = isVideoPlaying ? 24000 : 2000; 
    //   // 24 seconds for video, 2 seconds for images
    //   slideTimer = setTimeout(() => {
    //     goToNextSlide();
    //   }, 2400 );
    // }
   
    return () => {
      // clearTimeout(slideTimer); // Clean up the timer
    };
  }, [currentIndex]); // Re-run when currentIndex or isVideoPlaying changes

  return (
    <div className="image-slider">
      <button className="prev-btn" onClick={goToPrevSlide}>
        &#10094;
      </button>

      <div className="image-container">
        {typeof images[currentIndex] === "string" && images[currentIndex].includes("youtube.com") ? (
          // Render YouTube video
          <div className="video-overlay">
            <iframe
              id="video-iframe" // ID to associate with YouTube player
              width="600"
              height="315"
              src={`${images[currentIndex]}?autoplay=1&mute=1&loop=1&controls=0&playlist=${images[currentIndex].split("/embed/")[1]}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          // Render image
          <img
            src={images[currentIndex]}
            alt={`Slide ${currentIndex + 1}`}
            className="slide-image"
          />
        )}
      </div>

      <button className="next-btn" onClick={goToNextSlide}>
        &#10095;
      </button>
    </div>
  );
};

export default ImageSlider;
