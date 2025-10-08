import { useEffect, useState,useRef } from "react";
import '../ChildSlider.css';

const Childslider = ({ images , name }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null); // Use useRef to store the interval reference

  const handleMouseEnter = () => {
    // Set interval to change the image every 300ms
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 300);
  };

  const handleMouseLeave = () => {
    // Clear the interval when mouse leaves
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null; // Reset the intervalRef after clearing
    }
  };

  useEffect(() => {
    return () => {
      // Cleanup the interval when the component is unmounted
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);


  return (
    <div className="slider">
      <h2>{name}</h2>
      <img
        src={images[Math.floor(Math.random() * images.length)]}
        // alt={`Slide ${Math.floor(Math.random() * images.length) + 1}`}
        className="slider-image"
        onMouseEnter={handleMouseEnter} 
        onMouseLeave={handleMouseLeave}
      />
    
    </div>
  );
};

export default Childslider;
