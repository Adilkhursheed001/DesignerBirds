import React, { useEffect, useState } from "react";

const ScrollUp = () => {

  const [isAtTop, setIsAtTop] = useState(false);

  const handleScroll = () => {
    // Scroll to the top when button is clicked
    window.scrollTo({
      top: 0, // Scroll position
      behavior: "smooth", // Smooth scrolling
    });
  };

  useEffect(() => {
    const checkScrollPosition = () => {
      const atTop = window.scrollY === 0;
      setIsAtTop(atTop);
    };

    // Add event listener to track scroll
    window.addEventListener("scroll", checkScrollPosition);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener("scroll", checkScrollPosition);
    };
  }, []);

  
      return(
        <div onClick={handleScroll} className={`Scroll-Up ${isAtTop ? "scrolled-to-top" : ""}`}>
            <i className="fa-solid fa-arrow-up"></i>
        </div>

      );
};


export default ScrollUp;