import React from 'react'

const ServicesEducation = () => {
    return (
        <>
            <section className="service-one" style={{ backgroundImage: 'url(assets/images/background/service-bg.png)' }}>
                <div className="auto-container">

                    <div className="sec-title centered light">
                        <h2 className="sec-title_heading">Mission & Vision</h2>
                    </div>
                    <div className="row clearfix">

                        <div className="service-block_one col-lg-4 col-md-6 col-sm-12">
                            <div className="service-block_one-inner wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1000ms">
                                <div className="service-block_one-upper">
                                    <div className="service-block_one-icon flaticon-quran-1" />
                                    <div className="service-block_one-big_icon">
                                        <img src="assets/images/icons/service-1.png" alt />
                                    </div>
                                    <h4 className="service-block_one-heading"><a to="service-detail.html" style={{ color: "black" }}>Objective</a></h4>
                                    <br />
                                    <div className="service-block_one-text">To please Allah (swt) by following the teachings
                                        of the Qur’an and the Sunnah of His Prophet,
                                        Muhammad (pbuh).</div>
                                </div>
                            </div>
                        </div>

                        <div className="service-block_one col-lg-4 col-md-6 col-sm-12">
                            <div className="service-block_one-inner wow fadeInUp" data-wow-delay="0ms" data-wow-duration="1000ms">
                                <div className="service-block_one-upper">
                                    <div className="service-block_one-icon flaticon-pray" />
                                    <div className="service-block_one-big_icon">
                                        <img src="assets/images/icons/service-1.png" alt />
                                    </div>
                                    <h4 className="service-block_one-heading"><a to="service-detail.html" style={{ color: "black" }}>Mission <br />
                                    </a></h4>
                                    <br />

                                    <div className="service-block_one-text">Provides a variety of services to meet the spiritual and social needs of the Muslim community</div><br />
                                </div>
                            </div>
                        </div>

                        <div className="service-block_one col-lg-4 col-md-6 col-sm-12">
                            <div className="service-block_one-inner wow fadeInRight" data-wow-delay="0ms" data-wow-duration="1000ms">
                                <div className="service-block_one-upper">
                                    <div className="service-block_one-icon flaticon-quran-2" />
                                    <div className="service-block_one-big_icon">
                                        <img src="assets/images/icons/service-1.png" alt />
                                    </div>
                                    <h4 className="service-block_one-heading"><a to="service-detail.html" style={{ color: "black" }}>Vision</a></h4>
                                    <br />
                                    <div className="service-block_one-text">To become a comprehensive center of learning and spirituality for all age groups and demographics within
                                        the Muslim community.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="courses-two" style={{ backgroundImage: 'url(assets/images/background/courses-two_bg.png)' }}>
                <div className="auto-container">
                <div className="sec-title centered light">
                        <h2 className="sec-title_heading" style={{color:"black"}}>Services & Education</h2>
                    </div>
                    <div className="row clearfix">
                        
                        <div className="course-block_two col-lg-4 col-md-6 col-sm-12">
                            <div className="course-block_two-inner wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1000ms">
                                <div className="course-block_two-image">
                                    <a to="/"><img src="assets/images/resource/IMG_0886-scaled.jpg.webp" alt /></a>
                                </div>
                                <div className="course-block_two-content">
                                    <div className="course-block_two-icon">
                                        <img src="assets/images/icons/course-block_two.png" alt />
                                    </div>
                                    <a to="/" className="course-block_two-study" style={{color:"white"}}>Take a Tour</a>
                                    <h4 className="course-block_two-heading" ><a style={{color:"black", fontSize:"16px", lineHeight:"22px"}} to="/">Experience our community dedicated to the Path of Peace (Islam).</a></h4>
                                   
                                </div>
                            </div>
                        </div>
                        
                        <div className="course-block_two col-lg-4 col-md-6 col-sm-12">
                            <div className="course-block_two-inner wow fadeInLeft" data-wow-delay="150ms" data-wow-duration="1000ms">
                                <div className="course-block_two-image">
                                    <a to="/"><img src="assets/images/resource/DSC_0618-scaled.jpg" alt /></a>
                                </div>
                                <div className="course-block_two-content">
                                    <div className="course-block_two-icon">
                                        <img src="assets/images/icons/course-block_two.png" alt />
                                    </div>
                                    <a to="/" className="course-block_two-study" style={{color:"white"}}>Ask The Sheikh</a>
                                    <h4 className="course-block_two-heading"><a to="/" style={{color:"black", fontSize:"16px", lineHeight:"22px"}}>Seek answers to your questions via e-mail or by scheduling a meeting.</a></h4>
                                    
                                </div>
                            </div>
                        </div>
                        
                        <div className="course-block_two col-lg-4 col-md-6 col-sm-12">
                            <div className="course-block_two-inner wow fadeInLeft" data-wow-delay="300ms" data-wow-duration="1000ms">
                                <div className="course-block_two-image">
                                    <a to="/"><img src="assets/images/resource/Screen-Shot-2024-03-14-at-5.25.25-PM.JPG" alt /></a>
                                </div>
                                <div className="course-block_two-content">
                                    <div className="course-block_two-icon">
                                        <img src="assets/images/icons/course-block_two.png" alt />
                                    </div>
                                    <a to="/" className="course-block_two-study" style={{color:"white"}}>Zakah Request</a>
                                    <h4 className="course-block_two-heading"><a to="/" style={{color:"black", fontSize:"16px", lineHeight:"22px"}}>Anyone facing financial distress has a team of trained professionals to support you.</a></h4>
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default ServicesEducation