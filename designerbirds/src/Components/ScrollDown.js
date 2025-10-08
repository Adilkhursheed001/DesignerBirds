import React, { useRef } from 'react';


const ScrolltoView = () =>{
      
    const handleScroll = () => {
        window.scrollTo({
          top: 700, // Adjust the scroll position (in pixels) as needed
          behavior: 'smooth',
        });
      };


      return(
        <a href="#" onClick={handleScroll}>
          <div id="mouse-scroll">
            <div class="mouse">
              <div class="mouse-in"></div>
            </div>
            <div>
                <span class="down-arrow-1"></span>
                <span class="down-arrow-2"></span>
                <span class="down-arrow-3"></span>
            </div>
          </div>
       </a>

      );
}

export default ScrolltoView;