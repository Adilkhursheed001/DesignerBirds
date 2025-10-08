import Footer from "./footer";
import HeaderComp from "./Header";
import ScrollUp from "./ScrollUp";
import Bannerimage from '../assets/images/008.avif';
import '../FreshGrow.css';
import image1 from '../assets/images/FreshGrow/02.jpg'
import image2 from '../assets/images/FreshGrow/03.jpg'
import image3 from '../assets/images/FreshGrow/04.jpg'
import image4 from '../assets/images/FreshGrow/05.jpg'
import image5 from '../assets/images/FreshGrow/06.jpg'
import image6 from '../assets/images/FreshGrow/07.jpg'
import image7 from '../assets/images/FreshGrow/08.jpg'
import image8 from '../assets/images/FreshGrow/09.jpg'
import image9 from '../assets/images/FreshGrow/10.jpg'
import image10 from '../assets/images/FreshGrow/11.jpg'
import image11 from '../assets/images/FreshGrow/12.jpg'
import image12 from '../assets/images/FreshGrow/13.jpg'
import image13 from '../assets/images/FreshGrow/14.jpg'
import image14 from '../assets/images/FreshGrow/15.jpg'
import image15 from '../assets/images/FreshGrow/16.jpg'
import image16 from '../assets/images/FreshGrow/17.jpg'
import image17 from '../assets/images/FreshGrow/18.jpg'
import image18 from '../assets/images/FreshGrow/19.jpg'
import image19 from '../assets/images/FreshGrow/20.jpg'
import image20 from '../assets/images/FreshGrow/21.jpg'
import image21 from '../assets/images/FreshGrow/22.jpg'
import image22 from '../assets/images/FreshGrow/23.jpg'
import BottomSlider from "./BottomSlider";
import HamburgerMenu from "./HamburgerSidebar";


const Freshgrow = () => {




    return(
        
        
        <div className="Freshgrow-container">
            <div className="BannerImage">
               <img src={Bannerimage}/>
            </div>
            <HeaderComp/>
            <HamburgerMenu/>
            <div className="description">
            
                 <div className="Jobs-done">
                    <div className="client">
                        <h2>Freshgrow</h2>
                    </div>
                    <div className="Sector">
                        <h3>Sector</h3>
                        <h2>FMCG</h2>
                    </div>
                    <div className="Services">
                        <h3>Services</h3>
                        <h2>Brand Positioning</h2>
                        <h2>Naming</h2>
                        <h2>Brand Portfolio and Architecture</h2>
                        <h2>Brand Identity Systems (CI/VI) Packaging design</h2>
                        <h2>Event organized</h2>
                        <h2>Environment Design</h2>
                    </div>
                    <div className="Country">
                        <h3>Country</h3>
                        <h2>India</h2>
                    </div>

                     
                 </div>
                 <div className="Brief">
                          <h3>The catchy company tag line was also included in the<br/> logo design with a smaller font size.
                             Fresh Grow <br/> Productions also requested the creation of brochures,<br/> Stationery Design, Store Branding from us.
                              Our team of <br/>designers ensured that the brochure design clearly <br/>represents themes like agriculture, farmers, food <br/>processing, greenery, and vegetables.
                              As such, we worked<br/> to bring out the essence of all such themes in the <br/>brochure design.</h3>
                              
                 </div>
            </div>

            <div className="images">
                <img src={require('../assets/images/FreshGrow/02.jpg')}/>
                <div className="row-wise">
                        <img src={image2}/>
                        <img src={image3}/>
                </div>
                <img src={image4}/>
                <img src={image5}/>
                <div className="row-wise">
                        <img src={image6}/>
                        <img src={image7}/>
                </div>
                <div className="row-wise">
                        <img src={image8}/>
                        <img src={image9}/>
                </div>
                <img src={image10}/>
                <img src={image11}/>
                <img src={image12}/>
                <div className="row-wise">
                        <img src={image13}/>
                        <img src={image14}/>
                </div>
                <img src={image15}/>
                <div className="row-wise">
                        <img src={image15}/>
                        <img src={image16}/>
                </div>
                <div className="row-wise">
                        {/* <img src={image17}/> */}
                        {/* <img src={image18}/> */}
                        {/* <img src={image19}/> */}
                        {/* <img src={image20}/> */}
                        <img src={image21} />
                        <img src={image22}/>
                </div>
                
            </div>
            <div className="case-study">

            </div>
         <h2 className="related-projects">Related projects</h2>
        <BottomSlider/>
        <Footer/>
        <ScrollUp/>
    </div>
    );
}

export default Freshgrow;