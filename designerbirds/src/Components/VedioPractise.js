import '../VedioPractice.css'
import vedio1 from '../assets/Vedio/realEstate.mp4';

const VedioPractice  = () => {
 


    return (
      <div className="Vedio-Container">
          <div className='Vedio-frame'>
              <video src={vedio1} muted loop autoPlay>
                  
              </video>
          </div>
      </div>
    );
};

export default VedioPractice;