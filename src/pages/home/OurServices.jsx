import React from 'react'

const OurServices = () => {
    return (
        <>
            <section className="institute-one">
                <div className="auto-container">
                    <div className="sec-title centered">
                        <h2 className="sec-title_heading">Our Services</h2>
                    </div>
                    <div className="row clearfix">
                        <div className="institute-block_one col-xl-3 col-lg-6 col-md-6 col-sm-12">
                            <div className="institute-block_one-inner wow fadeInLeft" data-wow-delay="150ms" data-wow-duration="1000ms">
                                <div className="institute-block_one-bismillah" style={{ backgroundImage: 'url(assets/images/icons/bismillah-5.png)' }} />
                                <div className="institute-block_one-icon flaticon-quran-1" />
                                <h4 className="institute-block_one-heading"><a to="/" style={{color:"black"}}>Coming Soon</a></h4>
                                <div className="institute-block_one-text">Sign Up For Recurring Donations</div>
                            </div>
                        </div>
                        <div className="institute-block_one color-two col-xl-3 col-lg-6 col-md-6 col-sm-12">
                            <div className="institute-block_one-inner wow fadeInLeft" data-wow-delay="150ms" data-wow-duration="1000ms">
                                <div className="institute-block_one-bismillah" style={{ backgroundImage: 'url(assets/images/icons/bismillah-5.png)' }} />
                                <div className="institute-block_one-icon flaticon-pray-1" />
                                <h4 className="institute-block_one-heading"><a to="/"  style={{color:"black"}}>Coming Soon
                                    </a></h4>
                                <div className="institute-block_one-text"> Upcoming Events</div>
                            </div>
                        </div>
                        <div className="institute-block_one color-three col-xl-3 col-lg-6 col-md-6 col-sm-12">
                            <div className="institute-block_one-inner wow fadeInLeft" data-wow-delay="150ms" data-wow-duration="1000ms">
                                <div className="institute-block_one-bismillah" style={{ backgroundImage: 'url(assets/images/icons/bismillah-5.png)' }} />
                                <div className="institute-block_one-icon flaticon-education" />
                                <h4 className="institute-block_one-heading"><a to="/"  style={{color:"black"}}>Coming Soon <br />
                                    </a></h4>
                                <div className="institute-block_one-text">Counseling Service</div>
                            </div>
                        </div>
                        <div className="institute-block_one color-four col-xl-3 col-lg-6 col-md-6 col-sm-12">
                            <div className="institute-block_one-inner wow fadeInLeft" data-wow-delay="150ms" data-wow-duration="1000ms">
                                <div className="institute-block_one-bismillah" style={{ backgroundImage: 'url(assets/images/icons/bismillah-5.png)' }} />
                                <div className="institute-block_one-icon flaticon-time-management" />
                                <h4 className="institute-block_one-heading"><a to="/"  style={{color:"black"}}> Coming Soon</a></h4>
                                <div className="institute-block_one-text">Free Health Clinic</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default OurServices