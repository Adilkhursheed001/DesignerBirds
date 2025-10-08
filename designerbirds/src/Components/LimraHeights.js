import Footer from "./footer";
import HeaderComp from "./Header";
import ScrollUp from "./ScrollUp";
import '../limraheights.css';

const LimraHeight = () => {



    return(
        <div>
            <HeaderComp/>
            <div className="LimraHeights">
                <div className="images">
                    
                </div>
                <div className="case-study">

                </div>
            </div>

            <Footer customStyles={{ top: "500px"}}/>
            <ScrollUp/>
        </div>
    );
}

export default LimraHeight;