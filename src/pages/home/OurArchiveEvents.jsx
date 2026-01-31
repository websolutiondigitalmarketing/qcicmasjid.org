import React from 'react'

const OurArchiveEvents = () => {
    return (
        <>
            <section className="events-one mt-lg-5">
                <div className="auto-container">
                    <div className="sec-title centered">
                        <h2 className="sec-title_heading mt-lg-4">Our Archive Events</h2>
                    </div>
                    <div className="row clearfix">
                        <div className="event-block_one col-lg-4 col-md-6 col-sm-12">
                            <div className="event-block_one-inner">
                                <div className="event-block_one-image">
                                    <a to="event-detail.html"><img src="assets/images/resource/qcicmasjid.jpeg" alt /></a>
                                </div>
                                <div className="event-block_one-content">
                                    <div className="event-block_one-time">June 5, 2023 to June 30, 2023</div>
                                    <div className="event-block_one-location"><i className="fa-solid fa-clock fa-fw" /> 11:00 am to 2:00 pm</div>
                                    <h5 className="event-block_one-heading"><a to="event-detail.html" style={{ color: "#002046" }}>   QCIC Summer Camp</a></h5>
                                </div>
                            </div>
                        </div>
                        <div className="event-block_one col-lg-4 col-md-6 col-sm-12">
                            <div className="event-block_one-inner">
                                <div className="event-block_one-image">
                                    <a to="event-detail.html"><img src="assets/images/resource/qcicmasj.jpeg" alt /></a>
                                </div>
                                <div className="event-block_one-content">
                                    <div className="event-block_one-time">Saturday, 12:00 PM to 8:00 PM</div>
                                    <div className="event-block_one-location"><i className="fa-solid fa-clock fa-fw" /> 2023-04-22 12:00</div>
                                    <h5 className="event-block_one-heading"><a to="event-detail.html" style={{ color: "#002046" }}>ATX Eid Fest ’23</a></h5>
                                </div>
                            </div>
                        </div>
                        <div className="event-block_one col-lg-4 col-md-6 col-sm-12">
                            <div className="event-block_one-inner">
                                <div className="event-block_one-image">
                                    <a to="event-detail.html"><img src="assets/images/resource/qcicmasji.jpeg" alt /></a>
                                </div>
                                <div className="event-block_one-content">
                                    <div className="event-block_one-time">Friday, 7:00 PM to 9:00 PM</div>
                                    <div className="event-block_one-location"><i className="fa-solid fa-clock fa-fw" /> 2023-04-21 19:00</div>
                                    <h5 className="event-block_one-heading"><a to="event-detail.html" style={{ color: "#002046" }}>EID Fiesta</a></h5>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default OurArchiveEvents