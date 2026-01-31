import React from 'react'
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <>

      <footer className="main-footer">
        <div className="footer_bg-image" style={{ backgroundImage: 'url(assets/images/background/footer-bg.jpg)' }} />
        <div className="auto-container">
          <div className="inner-container">
            {/* Widgets Section */}
            <div className="widgets-section">
              <div className="row clearfix">
                {/* Big Column */}
                <div className="big-column col-lg-6 col-md-12 col-sm-12">
                  <div className="row clearfix">
                    {/* Footer Column */}
                    <div className="footer-column col-lg-6 col-md-6 col-sm-12">
                      <div className="footer-widget logo-widget">
                        <div className="footer-logo"><Link to="/"><img src="assets/images/1726484413599.jpg" alt title /></Link></div>
                        {/* Footer List */}
                        <div className="footer_list">
                          <li> <a href='https://maps.app.goo.gl/TWNws7ogXPDbmk818' target="_blank"></a>17317 E Farm to Market Road 1431 Leander TX 78641 – United States</li>
                          <li>(737) 977-0423</li>
                        </div>
                        {/* Social Box */}
                        <div className="footer_socials">
                          <a to="https://www.facebook.com/qcicmasjid.org/?_rdr" target="_blank" style={{color:"white"}}><i className="fa-brands fa-facebook-f" /></a>
                          <a to="" style={{color:"white"}}><i className="fa-brands fa-twitter" /></a>
                          <a to="" style={{color:"white"}}><i className="fa-brands fa-youtube" /></a>
                          <a to="" style={{color:"white"}}><i className="fa-brands fa-instagram" /></a>
                        </div>
                      </div>
                    </div>
                    {/* Footer Column */}
                    <div className="footer-column col-lg-6 col-md-6 col-sm-12">
                      <div className="footer-widget links-widget">
                        <h4 className="footer-title">Links</h4>
                        <ul className="footer-list">
                          <li><a to="#" style={{color:"white"}}>Home</a></li>
                          <li><a to="#" style={{color:"white"}}>About us</a></li>
                          <li><a to="#"style={{color:"white"}}>How to Apply
                          </a></li>
                          <li><a to="#"style={{color:"white"}}>Writing Blog
                          </a></li>
                         
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Big Column */}
                <div className="big-column col-lg-6 col-md-12 col-sm-12">
                  <div className="row clearfix">
                    {/* Footer Column */}
                    <div className="footer-column col-lg-6 col-md-6 col-sm-12">
                      <div className="footer-widget links-widget">
                        <h4 className="footer-title">Other Link</h4>
                        <ul className="footer-list">
                          <li><a to="#"style={{color:"white"}}>FAQs
                          </a></li>
                          <li><a to="#"style={{color:"white"}}>Careers
                          </a></li>
                          <li><a to="#"style={{color:"white"}}>Contact Us</a></li>
                          <li><a to="#"style={{color:"white"}}>Donate Now</a></li>
                        </ul>
                      </div>
                    </div>
                    {/* Footer Column */}
                    <div className="footer-column col-lg-6 col-md-6 col-sm-12">
                      <div className="footer-widget newsletter-widget">
                        <h4 className="footer-title">About Us</h4>
                        <div className="footer-text">The vision of Masjid QCIC Masjid is to preserve, implement, and disseminate Islamic knowledge, as well as nurturing and preparing our future leaders through sound, traditional understanding and learning.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer_bottom-bg" style={{ backgroundImage: 'url(assets/images/background/footer-bg_2.jpg)' }}>
          </div>
          <div className="auto-container">
            <div className="d-flex justify-content-between align-items-center flex-wrap">
              <div className="copyright" style={{fontSize:"17px"}}>2024 © QCIC Masjid | <a href='https://astuteitservices.com/' target='_blank' style={{color:"white"}}> Designed by Astute IT Services</a></div>
            </div>
          </div>
        </div>
      </footer>




    </>
  )
}

export default Footer