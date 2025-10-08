import React, { useState, useEffect } from "react";
import HeaderComp from './Header';
import Project from './Projects';
import MiddleDetails from './Middledetails';
import Footer from './footer';
import ScrolltoView from './ScrollDown';
import ScrollUp from './ScrollUp';
import '../App.css';
import '../footer.css';
import { Link } from "react-router-dom";
import VideoComponent from './VedioComponent';
import HamburgerMenu from './HamburgerSidebar';
import MobileVideoComponent from './ResponsiveMobile';
import NewFooter from "./FooterNew";


const Home = () => {
  
    

    const [isMobile, setIsMobile] = useState(false);
    


    useEffect(() => {
      const handleResize = () => setIsMobile(window.matchMedia("(max-width: 480px)").matches);
      window.addEventListener("resize", handleResize);
      handleResize(); // Initial check
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    return isMobile ? <MobileUI /> : <DesktopUI />;
   };
      
    const MobileUI = () => 
       <Link to="/">     
           <div className='banner'>
               <HeaderComp/>
               <HamburgerMenu/>
               <MobileVideoComponent/>
               <ScrolltoView/>
           </div>
           <MiddleDetails/>
           <Project/>
           <NewFooter/>
           <ScrollUp/>
           </Link>   
        


    const DesktopUI = () => 
        <Link to="/">
           
        
           <div className='banner'>
               <HeaderComp/>
               <HamburgerMenu/>
               <VideoComponent/>
               <ScrolltoView/>
           </div>
           <MiddleDetails/>
           <Project/>
           <NewFooter/>
           <ScrollUp/>
           </Link>   
        

export default Home;