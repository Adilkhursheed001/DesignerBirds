
import React, { useState, useRef, useEffect } from 'react';
import '../Type of Work/TypeOfWork.css';
import LogoDesign from "./logodesign/LogoDesign";
import Footer from "../footer";
import HeaderComp from "../../Components/Header";
import { Link } from "react-router-dom";
import StationaryDesign from  "./StationaryDesign/StationaryDesign"

const WorkType = () => {
    
    const [activeTab, setActiveTab] = useState('type-work');
    const underlineRef = useRef();
    const [direction, setDirection] = useState('right');

    const handleTabClick = (tab) => {
      if (tab !== activeTab) {
        setDirection(tab === 'type-client' ? 'left' : 'right');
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
  

    return(
        <div>   
           <HeaderComp style={{ position: 'relative' }}/>    
     <div className="tabs-container">
     <div className="tabs">
        <Link to="/Work">
            <button
            className={`tab-link type-client ${activeTab === 'type-client' ? 'active' : ''}`}
            onClick={() => handleTabClick('type-client')}
        >
            Type of Client
            </button>
        </Link>
       <button
         className={`tab-link type-work ${activeTab === 'type-work' ? 'active' : ''}`}
         onClick={() => handleTabClick('type-work')}
       >
         Type of Work
       </button>
       <span ref={underlineRef} className="underline" />
     </div>

     <div className="content">
        <div  className={`tab-content ${activeTab === 'type-work' ? `active enter-${direction}` : `exit-${direction}`}`}>
            <LogoDesign/>
            <StationaryDesign/>
       </div>
        <div className={`tab-content ${activeTab === 'type-client' ? `active enter-${direction}` : `exit-${direction}`}`}>
             
       </div>
     </div>
   </div>
   <Footer/>
   </div> 
    ); 
};

export default WorkType;