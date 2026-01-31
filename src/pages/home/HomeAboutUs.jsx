import React from 'react'
import { Link } from "react-router-dom";


const HomeAboutUs = () => {
    return (
        <>
            <section className="welcome-three">
                <div className="welcome-three_pattern" style={{ backgroundImage: 'url(assets/images/background/welcome-two_pattern.png)' }} />
                <div className="welcome-three_pattern-two" style={{ backgroundImage: 'url(assets/images/background/welcome-two_pattern-two.png)' }} />
                <div className="auto-container">
                    <div className="row clearfix">
                        {/* Image Column */}
                        <div className="welcome-three_image-column col-lg-6 col-md-12 col-sm-12">
                            <div className="welcome-three_image-outer">
                                <div className="welcome-three_color-box" />
                                <div className="welcome-three_dots" style={{ backgroundImage: 'url(assets/images/background/pattern-2.png)' }} />
                                <div className="welcome-three_dots-two" style={{ backgroundImage: 'url(assets/images/background/pattern-2.png)' }} />
                                <div className="welcome-three_image">
                                    <img src="assets/images/resource/welcome-5.jpg" alt />
                                </div>
                                <div className="welcome-three_image-two">
                                    <img src="assets/images/resource/welcome-6.jpg" alt />
                                </div>
                            </div>
                        </div>
                        {/* Content Column */}
                        <div className="welcome-three_content-column col-lg-6 col-md-12 col-sm-12">
                            <div className="welcome-three_content-outer">
                                {/* Sec Title */}
                                <div className="sec-title">
                                    <div className="sec-title_title d-flex align-items-center">Welcome to QCIC Masjid
                                        {/* <span><img src="assets/images/icons/bismillah-2.png" alt /></span> */}
                                        </div>
                                    <h2 className="sec-title_heading">Assalamualaikum Warahmatullahi Wabarakatuh</h2>
                                </div>
                                <div className="welcome-three_years d-flex align-items-center flex-wrap">
                                    {/* <span className="fa-solid fa-globe fa-fw" /> */}
                                    QCIC is a 501(c)(3) Non-Profit Organization
                                </div>
                                <div className="welcome-three_text">All of its activities are in accordance with the teachings of the Quran and follow the teachings and traditions of Prophet Mohammed (Peace Be upon Him).</div>
                                <div className="welcome-three_text">QCIC is a multi-ethnic, multi-racial, multi-lingual, non-sectarian, diverse, and open community committed to full and equal participation and involvement of men and women who are community members of QCIC and subscribe to accept its rules, regulations, and procedures. QCIC is committed to civic and civil engagement with communities of other faiths and society at large.</div>
                               
                                <div className="welcome-three_button">
                                    <a to="about.html" className="theme-btn btn-style-one">
                                        <span className="btn-wrap">
                                            <span className="text-one">Read More</span>
                                            <span className="text-two">Read More</span>
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default HomeAboutUs