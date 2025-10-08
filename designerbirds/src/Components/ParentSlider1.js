import Childslider from "./ChildsSlider";
import Footer from "./footer";
import childslide1 from '../assets/images/chilslideimages/1.png';
import childslide2 from '../assets/images/chilslideimages/2.png';
import childslide3 from '../assets/images/chilslideimages/3.png';
import '../ParentSlider.css';

const ParentSlider = () => {

    const slider1Images = [childslide1,childslide2,childslide3];
    const slider2Images = [childslide1,childslide2,childslide3];
    const slider3Images = [childslide1,childslide2,childslide3];

    return(
       <div className="ParentSildercontainer">
            
                <Childslider images={slider1Images} name="FMCG"/>
                <Childslider images={slider2Images} name='Food & Drink'/>
                <Childslider images={slider3Images} name="Real Estate"/>
           
             
             
       </div>
       
    );
};

export default ParentSlider;