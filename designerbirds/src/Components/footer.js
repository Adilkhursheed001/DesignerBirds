import React from 'react';
import { Link } from "react-router-dom";

const Footer = () => {
   

    return (
    
        <div className="footer-wrappper">
             <div className="footer-text">
                <h1>WAYS TO CONTACT US <br/> FROM YOUR LOCATION</h1>
                <h2>Our assistance is available around the clock, every day of the week.</h2>
                <h3>Every guide is trained and excited to work with you, whether you need help with a 
                counsultancy or you're looking for a team to build <br/>your complete design process.</h3>
             </div>
             <div className='footer-contact'>
                   <div className='column-1'>
                          <h2>CALL US FOR FRESH BUSINESS</h2>
                          <div>
                            Contact our support team for any quaries <br/> mail us at -<br/>
                            contact@designerbirds.com<br/>
                            muscat@designerbirds.com<br/>
                            dubai@designerbirds.com<br/>
                            or call us at :<br/>
                            INDIA OFFICE -<br/>
                            +91 760 760 7642<br/>
                            MUSCAT OFFICE -<br/>
                            +968 78240543<br/>
                             DUBAI OFFICE - <br/>
                            +971 50 280 8240 <br/>
                            Landline / Fax :<br/>
                            0522 433 4922<br/>
                          </div>
                   </div>
                   <div className='column-2'>
                        <h2>FOR TECHNICAL SUPPORT</h2>
                        <div>
                           mail at :<br/>
                           contact@designerbirds.com<br/>
                            designerbirds@gmail.com<br/>
                            or contact us at :<br/>
                            INDIA OFFICE -<br/>
                            +91 8177 000 316<br/>
                            +91 9695 854 347<br/>
                            MUSCAT OFFICE -<br/>
                            +968 78240543 <br/>
                            DUBAI OFFICE - <br/>
                            +971 50 280 8240
                        </div>
                   </div>
                   <div className='column-3'>
                         <div className='social-link'>
                            <h2>FOLLOW NOW ON</h2>
                            <div className='social-font'>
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
                         <div className='whatsapp'>
                            <h2>CHAT NOW ON WHATSAPP</h2>
                            <div>
                            Chat with our sales &<br/>
                             support team for <br/>
                             quick answers about<br/>
                              the product features,<br/>
                               pricing and more.<br/>
                            whatsapp :<br/>
                            +91 8177 000 316<br/>
                            +968 78240543 
                            </div>
                         </div>
                         
                   </div>
             </div>
             <div className='footer-copyright'>
                © Designerbirds  2025  
                <Link to="/sitemap">
                    <span className='sitemap'>
                    Sitemap 
                    </span>
                 </Link>
             </div>
        </div>
       
    );
};

export default Footer;