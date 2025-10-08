
import Product from '../assets/images/logo.webp';
import { Link } from "react-router-dom";
import '../Header.css';

const HeaderComp = ({ style }) => {
    
   

    return (
       <div className="header-container" style={style}>
          <div className="image">
            <Link to= "/">
               <img className="logo-image" src={Product} />
            </Link>
             
          </div>
          {/* <div className="header">
            <div>about</div>
            <Link to="/work">
               <div>work</div>
            </Link>
            <div>our gallery</div>
            <div>our blog</div>
            <div>contact us</div>
            <div>gratify</div>
          </div> */}
       </div>
    );
};

export default HeaderComp;