import React from 'react'
import { Link } from "react-router-dom";
import HomeBannerSlider from '../../component/slidercomponent/HomeBannerSlider';


const HomeBanner = () => {
    return (
        <>

            <section className="slider-one">
                <div className="main-slider swiper-container">
                    <div className="">
                        <HomeBannerSlider />
                        {/* <div className="swiper-slide">
                            <div className="slider-one_image-layer" style={{ backgroundImage: 'url(assets/images/main-slider/1.jpg)' }} />
                            <div className="auto-container">
                                
                                <div className="slider-one_content">
                                    <div className="slider-one_content-inner">
                                        <div className="slider-one_title">Largest Online Madrasah</div>
                                        <h1 className="slider-one_heading">Islamic Online <br /> Madrasah</h1>
                                        <div className="slider-one_text">Islamic online madrasah is an ISO certified educational
                                            institution of international standards</div>
                                        <div className="slider-one_button">
                                            <a href="course-detail.html" className="theme-btn btn-style-two">
                                                <span className="btn-wrap">
                                                    <span className="text-one">Find the course</span>
                                                    <span className="text-two">Find the course</span>
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="swiper-slide">
                            <div className="slider-one_image-layer" style={{ backgroundImage: 'url(assets/images/main-slider/2.jpg)' }} />
                            <div className="auto-container">
                                
                                <div className="slider-one_content">
                                    <div className="slider-one_content-inner">
                                        <div className="slider-one_title">Largest Online Madrasah</div>
                                        <h1 className="slider-one_heading">Islamic Online <br /> Madrasah</h1>
                                        <div className="slider-one_text">Islamic online madrasah is an ISO certified educational
                                            institution of international standards</div>
                                        <div className="slider-one_button">
                                            <a href="course-detail.html" className="theme-btn btn-style-two">
                                                <span className="btn-wrap">
                                                    <span className="text-one">Find the course</span>
                                                    <span className="text-two">Find the course</span>
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="swiper-slide">
                            <div className="slider-one_image-layer" style={{ backgroundImage: 'url(assets/images/main-slider/3.jpg)' }} />
                            <div className="auto-container">
                                
                                <div className="slider-one_content">
                                    <div className="slider-one_content-inner">
                                        <div className="slider-one_title">Largest Online Madrasah</div>
                                        <h1 className="slider-one_heading">Islamic Online <br /> Madrasah</h1>
                                        <div className="slider-one_text">Islamic online madrasah is an ISO certified educational
                                            institution of international standards</div>
                                        <div className="slider-one_button">
                                            <a href="course-detail.html" className="theme-btn btn-style-two">
                                                <span className="btn-wrap">
                                                    <span className="text-one">Find the course</span>
                                                    <span className="text-two">Find the course</span>
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                    </div>
                    <div className="slider-one-arrow">
                        <div className="main-slider-prev fas fa-arrow-left fa-fw" />
                        <div className="main-slider-next fas fa-arrow-right fa-fw" />
                    </div>
                </div>
            </section>


        </>
    )
}

export default HomeBanner