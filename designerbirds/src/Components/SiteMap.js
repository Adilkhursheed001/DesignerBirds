import HeaderComp  from "./Header";
import '../Sitemap.css';
import Footer from "./footer";
import ScrollUp from "./ScrollUp";
import { useEffect } from "react";

const SiteMap = () => {
         
        



   return (
    
    <div>
        <HeaderComp style={{ position: 'relative' }}/>
        <h1>Sitemap</h1>
        <div className="sitemap-container">
                <div className="Work">
                       <h2>Work</h2>
                            <li>Nawabeens</li>
                            <li>Morningindia</li>
                            <li>Lemonbakery</li> 
                            <li>Kingskross</li> 
                            <li>Goodmorning</li> 
                            <li>Queensmedicare</li> 
                            <li>Freshgrow</li>
                            <li>Luckystartravelco.</li>
                            <li>Singaporemall</li>
                            <li>Specialfares</li>
                            <li>Naturalfarms</li>  

                                         
                </div>

                <div className="services">
                        <h2>Services</h2>
                            <li>Graphics design</li>
                            <li>Logo design</li>
                            <li>Packaging design</li>
                            <li>Brand design</li>
                            <li>Exterior design</li>
                            <li>Interior design</li>
                            <li>Environmental design</li>
                           
                </div>

                <div className="Pages">
                        <h2>Pages</h2>
                            <li>About</li>
                            <li>Work</li>
                            <li>Our gallery</li>
                            <li>Our blog</li>
                            <li>Contact us</li>  
                            <li>Gratify</li>        
                </div>
        </div>
        <Footer/>
        <ScrollUp/>
      </div>
   );
};

export default SiteMap;




// <div class="overlay-text">Nawabeens<br/> <span>restaurant</span></div>
// </div>
// <div className="grid-item">
//  <img src={project3}/>
//  <div class="overlay-text">Morningindia<br/> <span>fmcg</span></div>
// </div>
// <div className="grid-item">
//  <img src={project4}/>
//  <div class="overlay-text">lemonbakery<br/> <span>bakery</span></div>
// </div>
// <div className="grid-item">
//  <img src={project5}/>
//  <div class="overlay-text">Kingskross<br/> <span>realestate agency</span></div>
// </div>
// <div className="grid-item">
//  <img src={project6}/>
//  <div class="overlay-text">Goodmorning<br/> <span>fmcg</span></div>
// </div>
// <div className="grid-item">
//  <img src={project7}/>
//  <div class="overlay-text">Queensmedicare<br/> <span>hospital</span></div>
// </div>

// <Link to="/freshgrow">
//    <div className="grid-item">
//    <img src={project8}/>
//    <div class="overlay-text">Freshgrow<br/> <span>fmcg</span></div>
//    </div>
// </Link>

// <div className="grid-item">
// <img src={project9}/>
// <div class="overlay-text">Luckystartravelco.<br/> <span>tarvel agency</span></div>
// </div>
// <div className="grid-item">
// <img src={project10}/>
// <div class="overlay-text">Singaporemall<br/> <span>shopping mall</span></div>
// </div>
// <div className="grid-item">
// <img src={project11}/>
// <div class="overlay-text">Specialfares<br/> <span>travel agency</span></div>
// </div>
// <div className="grid-item">
//  <img src={project12}/>
//  <div class="overlay-text">Naturalfarms<br/> <span>fmcg</span></div>
// </div>