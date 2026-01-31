import React, { useState } from 'react'
import { Link } from "react-router-dom";


const Hadear = () => {
  const [toggle, setToggle] = useState(false);

  const CloseClick = () => {
    setToggle(false);

  };
  const [ismobile, setIsmobile] = useState(0);

  // const { categorytotal } = useSelector((store) => store.categoryAll);


  const [showAbout, setShowAbout] = useState(true);
  const [showInterior, setShowInterior] = useState(true);
  const [showGallery, setShowGallery] = useState(true);

  const closemenu = () => {
    document.getElementById("mytogglebtn").classList.add("collapsed");
    document.getElementById("menu").classList.remove("in");
  };

  return (
    <>


      <header className="main-header">
        <div className="header-top mt-lg-3">
          <div className="auto-container">
            <div className="inner-container">
              <div className="d-flex justify-content-between align-items-center flex-wrap">
                <div className="left-box d-flex align-items-center flex-wrap">
                  <ul className="header-top_list">
                    <li><span className="icon fa-solid fa-envelope fa-fw" />info@qcicmasjid.org</li>
                  <li><span className="icon fa-solid fa-phone fa-fw" />  (737) 977-0423</li>
                  </ul>
                </div>
                <ul className="header-top_list-two">
                  <li><span className="icon fa-solid fa-location-dot fa-fw" /> <a href='https://maps.app.goo.gl/TWNws7ogXPDbmk818' target="_blank" style={{color:"white"}}> 17317 E Farm to Market Road 1431 Leander
                  TX 78641 – United States</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
       
        <div className="header-upper">
          <div className="auto-container">
            <div className="inner-container">
              <div className="d-flex justify-content-between align-items-center flex-wrap">
                <div className="logo-box">
                  <div className="logo"><Link to="/"><img src="assets/images/1726484413599.jpg" alt title /></Link></div>
                </div>
                <div className="nav-outer">
                 
                  <nav className="main-menu navbar-expand-md">
                    <div className="navbar-header">
                      <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="icon-bar" />
                        <span className="icon-bar" />
                        <span className="icon-bar" />
                      </button>
                    </div>
                    <div className="navbar-collapse collapse clearfix" id="navbarSupportedContent">
                      <ul className="navigation clearfix">
                        <li className="dropdown"><Link to="/">Home</Link>
                        </li>
                        <li className="dropdown"><a to="#">About Us</a>
                        </li>
                        <li className="dropdown"><a to="#">How to Apply</a>
                        </li>
                        <li className="dropdown"><a to="#">Writing Blog</a>
                        </li>
                        <li className="dropdown"><a to="#">FAQs</a>
                        </li>
                        <li className="dropdown"><a to="#">Careers</a>
                        </li>
                        <li><Link to="/contact-us">Contact Us</Link></li>
                      </ul>
                    </div>
                  </nav>
                </div>
                <div className="outer-box d-flex align-items-center flex-wrap">
                  <div className="header_button-box">
                    <a to="contact.html" className="theme-btn btn-style-one">
                      <span className="btn-wrap">
                        <span className="text-one">Donate Now</span>
                        <span className="text-two">Donate Now</span>
                      </span>
                    </a>
                  </div>
                  <div className="mobile-nav-toggler"><span className="icon flaticon-menu" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>



    </>
  )
}

export default Hadear