import project1 from "../assets/images/001.jpg";
import project2 from "../assets/images/002.jpg";
import project3 from "../assets/images/003.webp";
import project4 from "../assets/images/004.webp";
import project5 from "../assets/images/005.webp";
import project6 from "../assets/images/006.webp";
import project7 from "../assets/images/007.webp";
import project8 from "../assets/images/008.avif";
import project9 from "../assets/images/009.jpg";
import project10 from "../assets/images/010.jpg";
import project11 from "../assets/images/011.jpg";
import project12 from "../assets/images/012.jpg";
import '../Projects.css';
import { Link } from "react-router-dom";

const Project = () => {


    return(
       <div className="grid-container">
        <Link to="/limraheights">
            <div className="grid-item">
                  <img src={project1} alt="Limra Heights" />
                <div className="overlay-text">
                  Limraheights <br /> <span>realestate agency</span>
                </div>
            
            </div>
        </Link>
         <div className="grid-item">
            <img src={project2}/>
            <div class="overlay-text">Nawabeens<br/> <span>restaurant</span></div>
         </div>
         <div className="grid-item">
          <img src={project3}/>
          <div class="overlay-text">Morningindia<br/> <span>fmcg</span></div>
         </div>
         <div className="grid-item">
          <img src={project4}/>
          <div class="overlay-text">lemonbakery<br/> <span>bakery</span></div>
         </div>
         <div className="grid-item">
          <img src={project5}/>
          <div class="overlay-text">Kingskross<br/> <span>realestate agency</span></div>
         </div>
         <div className="grid-item">
          <img src={project6}/>
          <div class="overlay-text">Goodmorning<br/> <span>fmcg</span></div>
         </div>
         <div className="grid-item">
          <img src={project7}/>
          <div class="overlay-text">Queensmedicare<br/> <span>hospital</span></div>
         </div>
         
         <Link to="/freshgrow">
            <div className="grid-item">
            <img src={project8}/>
            <div class="overlay-text">Freshgrow<br/> <span>fmcg</span></div>
            </div>
        </Link>

         <div className="grid-item">
         <img src={project9}/>
         <div class="overlay-text">Luckystartravelco.<br/> <span>tarvel agency</span></div>
         </div>
         <div className="grid-item">
         <img src={project10}/>
         <div class="overlay-text">Singaporemall<br/> <span>shopping mall</span></div>
         </div>
         <div className="grid-item">
         <img src={project11}/>
         <div class="overlay-text">Specialfares<br/> <span>travel agency</span></div>
         </div>
         <div className="grid-item">
          <img src={project12}/>
          <div class="overlay-text">Naturalfarms<br/> <span>fmcg</span></div>
         </div>
         
       </div>
    );
};

export default Project;