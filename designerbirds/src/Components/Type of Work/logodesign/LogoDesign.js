import image1 from '../../../assets/images/chilslideimages/1.png';
import image2 from '../../../assets/images/chilslideimages/2.png';
import image3 from '../../../assets/images/chilslideimages/3.png';
import './LogoDesign.css';

const LogoDesign = () =>{
   
    return(
       <div className="logodesign-container">
             <h2>Logo Design</h2>
             <div className="logodesign-projects">

                <div>
                    <img src={image1}></img>
                    <h3>Freshgrow</h3>
                </div>

                <div>
                    <img src={image2}></img>
                    <h3>Freshgrow</h3>
                </div>

                <div>
                    <img src={image3}></img>
                    <h3>Freshgrow</h3>
                </div>

              
                
                
             </div>
             
       </div>
    );
}; 

export default LogoDesign;