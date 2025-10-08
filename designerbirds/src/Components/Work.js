import HeaderComp from "./Header";
import ParentSlider from "./ParentSlider1";
import '../Work.css';
import Footer from "./footer";
import React, { useState, useRef, useEffect } from 'react';
import { Link } from "react-router-dom";
import HamburgerMenu from './HamburgerSidebar';
const Work = () => {
  

          const [activeTab, setActiveTab] = useState('type-client');
          const underlineRef = useRef();
          const [direction, setDirection] = useState('left');

          const handleTabClick = (tab) => {
            if (tab !== activeTab) {
              setDirection(tab === 'type-work' ? 'right' : 'left');
              setActiveTab(tab);
            }
          };
        
          useEffect(() => {
            // Position the underline based on the active tab's button
            const activeButton = document.querySelector(`.tab-link.${activeTab}`);
            const underline = underlineRef.current;
        
            if (activeButton && underline) {
              underline.style.width = `${activeButton.offsetWidth}px`;
              underline.style.left = `${activeButton.offsetLeft}px`;
            }
          }, [activeTab]);
        


    return (
     //     <div>
     //        <HeaderComp style={{ position: 'relative' }}/>
     //        <SlidingTabs/>
     //     <div className="work-container">
     //          <ParentSlider/>
     //          <ParentSlider/>
     //          <ParentSlider/>
     //     </div>
     //     <Footer/>
     //
     <div>   
           <HeaderComp style={{ position: 'relative' }}/> 
           <HamburgerMenu style={{ background: 'black' }}/>   
     <div className="tabs-container">
     <div className="tabs">
       <button
         className={`tab-link type-client ${activeTab === 'type-client' ? 'active' : ''}`}
         onClick={() => handleTabClick('type-client')}
       >
         Type of Client
       </button>
       <Link to="/disciplines">
          <button
          className={`tab-link type-work ${activeTab === 'type-work' ? 'active' : ''}`}
          onClick={() => handleTabClick('type-work')}
          >
          Type of Work
          </button>
          <span ref={underlineRef} className="underline" />       
      </Link>
       
     </div>

     <div className="content">
       <div className={`tab-content ${activeTab === 'type-client' ? `active enter-${direction}` : `exit-${direction}`}`}>
          <ParentSlider/>
          <ParentSlider/>
          <ParentSlider/>
       </div>
       <div  className={`tab-content ${activeTab === 'type-work' ? `active enter-${direction}` : `exit-${direction}`}`}>

       </div>
     </div>
   </div>
   <Footer/>
   </div> 
    ); 
};

export default Work;