

import LearnMoreSlider from './LearnMoreSlider';
import '../MiddlePortion.css';

const MiddleDetails = () => {


    return (
       <div className="Middle-portion">

        <div className="text-left">
            <h2>Growing brands for creative ,<br/> commercial and cultural <br/> impact.</h2>
        </div>

        <div className='text-right'>
            <h3> DesignerBirds is an independent brand design<br/> 
             agency focused on creating growth through <br/>
             the power of design.</h3>
        </div>
        <div className='slider-container'>
            <LearnMoreSlider/>
        </div>
        
           
       </div>
    );

};

export default MiddleDetails;