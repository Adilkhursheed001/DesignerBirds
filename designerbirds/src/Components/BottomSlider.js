
import React,{ useEffect, useState } from 'react';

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


const  BottomSlider = () => {
    const projects = [
        { id: 1, title: "Project 1", image: project1 },
        { id: 2, title: "Project 2", image: project2 },
        { id: 3, title: "Project 3", image: project3  },
        { id: 4, title: "Project 4", image: project4  },
        { id: 5, title: "Project 5", image: project5  },
        { id: 6, title: "Project 5", image: project6  },
        { id: 7, title: "Project 5", image: project7  },
        { id: 8, title: "Project 5", image: project8  },
        { id: 9, title: "Project 5", image: project9  },
        { id: 10, title: "Project 5", image: project10  },
        { id: 11, title: "Project 5", image: project11  },
        { id: 12, title: "Project 5", image: project12  },
      ];
      
       {
        return (
            
          <div className="slider-container">
            <div className="slider-track">
              {/* Duplicating items to create a seamless loop */}
              {[...projects, ...projects,...projects,...projects].map((project, index) => (
                <div key={index} className="slider-item">
                  <img src={project.image} alt={project.title} />
                  <p>{project.title}</p>
                </div>
              ))}
            </div>
          </div>
        );
      }   
};

export default BottomSlider;
