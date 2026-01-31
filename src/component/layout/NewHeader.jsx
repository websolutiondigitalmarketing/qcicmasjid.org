import React, { useState } from 'react'
import { Link } from "react-router-dom";
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoMdClose } from 'react-icons/io';



const NewHeader = () => {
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

            <div className="header-top mt-lg-3">
                <div className="auto-container">
                    <div className="inner-container">
                        <div className="d-flex justify-content-between align-items-center flex-wrap">
                            {/* <div className="left-box d-flex align-items-center flex-wrap">
                                <ul className="header-top_list">
                                    <li><span className="icon fa-solid fa-envelope fa-fw" />info@qcicmasjid.org</li>
                                    <li><span className="icon fa-solid fa-phone fa-fw" />  (737) 977-0423</li>
                                </ul>
                            </div> */}
                             <ul className="header-top_list-two ">
                                {/* <li><span className="icon fa-solid fa-location-dot fa-fw" /> <a href='https://maps.app.goo.gl/TWNws7ogXPDbmk818' target="_blank" style={{ color: "white" }}> 17317 E Farm to Market Road 1431 Leander
                                    TX 78641 – United States</a></li> */}
                                    <li><span className="icon fa-solid fa-phone fa-fw" />  <a href="tel:+1 737-977-0423" style={{color:"white"}}> +1 737-977-0423 </a> </li>

                            </ul>
                            <div className="outer-box d-flex align-items-center flex-wrap"> 
                                <div className="header_button-box">
                                    <a to="contact.html" className="theme-btn btn-style-one">
                                        <span className="btn-wrap">
                                            <span className="text-one">Donate Now</span>
                                            <span className="text-two">Donate Now</span>
                                        </span>
                                    </a>
                                </div>
                            </div>
                           
                        </div>
                    </div>
                </div>
            </div>

            <header className="header-area stricky" style={{ backgroundColor: "white" }}>
                <div className="container">
                    <div className="row">
                        {/* <h6 style={{textAlign:"center", fontSize:"10px", marginTop:"5px"}}><b>License No. 1593</b></h6> */}
                        <div className="col-md-12 col-sm-12 col-xs-12">
                            <div className="outer-box clearfix">
                                <div className="logo">
                                    <Link to="/">
                                        <img src="assets/images/1726484413599.jpg" alt="Awesome Logo" />
                                    </Link>
                                </div>
                                <nav className="main-menu">
                                    <div className="navbar-header">
                                        <button
                                            id="mytogglebtn"
                                            v
                                            className="navbar-toggle collapsed"
                                            data-toggle="collapse"
                                            data-target="#menu"
                                        >
                                            <span className="icon-bar" />
                                            <span className="icon-bar" />
                                            <span className="icon-bar" />
                                        </button>
                                    </div>



                                    <div className="navbar-collapse collapse clearfix" id="menu">
                                        <ul className="navigation clearfix" style={{ fontFamily: "'PT Serif', serif" }} >
                                            <li className="current" >
                                                <a to="/" onClick={closemenu}>
                                                    Home
                                                </a>
                                            </li>
                                            {/* <li className="dropdown">
                        <Link to="/" onClick={closemenu}>About Us</Link>
                        <ul
                          style={
                            showAbout
                              ? { display: "block" }
                              : { display: "none" }
                          }
                        >
                          <li>
                            <Link to="/AboutUs" onClick={closemenu}>
                              About Us
                            </Link>
                          </li>

                          <li>
                            <Link to="/Mission" onClick={closemenu}>
                            Vision & Mission
                            </Link>
                          </li>
                        </ul>
                        <div
                          className="dropdown-btn"
                          onClick={() => setShowAbout(!showAbout)}
                        ></div>
                      </li>
                      <li className="dropdown">
                        <Link onClick={closemenu}>Our Services</Link>
                        <ul
                          style={
                            showAbout
                              ? { display: "block" }
                              : { display: "none" }
                          }
                        >

                          <li>
                            <Link to="/StudentVisa" onClick={closemenu}>
                              Student Visa
                            </Link>
                          </li>
                          <li>
                            <Link to="/TouristsVisa" onClick={closemenu}>
                            Visitor Visa
                            </Link>
                          </li>
                          <li>
                            <Link to="/DependentVisa" onClick={closemenu}>
                              Dependent Visa
                            </Link>
                          </li>
                        </ul>

                        <div
                          className="dropdown-btn"
                          onClick={() => setShowAbout(!showAbout)}
                        ></div>
                      </li>

                      <li className="">
                        <Link to="/Faq" onClick={closemenu}>
                          FAQ
                        </Link>
                      </li> */}

                                            <li className="">
                                                <a to="/" onClick={closemenu}>
                                                    How to Apply
                                                </a>
                                            </li>
                                            <li className="">
                                                <a to="/" onClick={closemenu}>
                                                    Writing Blog
                                                </a>
                                            </li>
                                            <li className="">
                                                <a to="/" onClick={closemenu}>
                                                    FAQs
                                                </a>
                                            </li>
                                            <li className="">
                                                <a to="/" onClick={closemenu}>
                                                    Careers
                                                </a>
                                            </li>
                                            <li className="">
                                                <a to="/" onClick={closemenu}>
                                                    Contact Us
                                                </a>
                                            </li>

                                            {/* <div className="outer-box d-flex align-items-center flex-wrap">
                                                <div className="header_button-box">
                                                    <a to="contact.html" className="theme-btn btn-style-one mt-lg-3">
                                                        <span className="btn-wrap">
                                                            <span className="text-one">Donate Now</span>
                                                            <span className="text-two">Donate Now</span>
                                                        </span>
                                                    </a>
                                                </div>
                                            </div> */}

                                        </ul>
                                    </div>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </header>


        </>
    )
}

export default NewHeader