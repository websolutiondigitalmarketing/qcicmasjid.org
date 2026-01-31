import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';

// import required modules
import { Autoplay } from 'swiper/modules';

export default function HomeBannerSlider() {
    return (
        <>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}


                modules={[Autoplay]}
                className="mySwiper"
            >
                <SwiperSlide>
                    <div className="">
                        <div className="slider-one_image-layer" style={{ backgroundImage: 'url(assets/images/main-slider/banner_1.jpeg)' }} />
                      
                    </div>
                </SwiperSlide>
                {/* <SwiperSlide>
                    <div className="">
                        <div className="slider-one_image-layer" style={{ backgroundImage: 'url(assets/images/main-slider/2.jpg)' }} />
                        <div className="auto-container">

                            <div className="slider-one_content">
                                <div className="slider-one_content-inner">
                                    <div className="slider-one_title">Welcome to QCIC Masjid</div>
                                    <h1 className="slider-one_heading" style={{fontSize:"72px"}}>QUAD City  <br /> Islamic Center</h1>
                                    <div className="slider-one_text">Come to pray and stay to make friends in our peaceful masjid, outdoors, cafes, and more</div>
                                    <div className="slider-one_button">
                                        <a href="course-detail.html" className="theme-btn btn-style-two">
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
                </SwiperSlide> */}
                {/* <SwiperSlide>
                    <div className="">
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
                    </div>
                </SwiperSlide> */}

            </Swiper>
        </>
    );
}
