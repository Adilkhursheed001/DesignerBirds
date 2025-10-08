import '../FooterNew.css';
import { Link } from "react-router-dom";
const NewFooter = () => {
     
    return(
        
        <div className='footer-new-wrapper'>
           <div className='footer-new-text'>
                <div className='footer-new-h1'>
                    <h1>Where creativity meets your <br/> brand’s story</h1>

                </div>
                

                <div className='footer-new-copyright'>
                    © Designerbirds  2025  
                    <Link to="/sitemap">
                        <span className='sitemap'>
                        Sitemap 
                        </span>
                    </Link>
                </div>

                <div className='footer-new-about'>
                    <h5>
                    We are a design agency turning ideas into impactful, 
                    visually <br/> stunning experiences.
                    Let’s create something amazing together!
                    </h5>
                </div>

           </div>
           <div className='footer-right-portion'>

           <div className='new-social-link'>
                    <h2>FOLLOW NOW ON</h2>
                        <div className='new-social-font'>
                            <a href="https://in.pinterest.com/designerbirdsofficial/">
                                <i class="fa-brands fa-pinterest"></i>
                            </a>
                            <a href="https://www.instagram.com/designerbirdsofficial/">   
                                <i class="fa-brands fa-instagram"></i>
                            </a>
                            <a href='https://www.facebook.com/designerbirdsofficial'>   
                                <i class="fa-brands fa-facebook"></i>
                            </a>
                            <a href='https://www.youtube.com/watch?v=odPAS55YHjg&t=1s'>
                                <i class="fa-brands fa-youtube"></i>
                            </a>
                        </div>           
                </div>


            <div className='contact'>
                            <div className='office india'>
                                    INDIA OFFICE -<br/>
                                    <span>+91 8177000316</span><br/>
                                    contact@designerbirds.com<br/>
                            </div>

                            <div className='office muscat'>
                                    MUSCAT OFFICE -<br/>
                                    <span>+968 78240543</span><br/>
                                    muscat@designerbirds.com<br/>
                            </div>

                            <div className='office dubai'>
                                    DUBAI OFFICE - <br/>
                                    <span>+971 50 280 8240</span> <br/>
                                    dubai@designerbirds.com<br/>
                            </div>
                            
                    </div>

            </div>
            <div className='footer-whatsApp-icon'>

            </div>
        </div>
    );

};

export default NewFooter;