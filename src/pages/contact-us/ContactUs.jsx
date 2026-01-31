import React, { useState } from 'react'
import { Link } from "react-router-dom";
import WhatsappIcon from '../../pages/WhatsappIcon';
import Footer from '../../component/layout/Footer';
import emailjs from "@emailjs/browser";




const ContactUs = () => {

    const [name, setName] = useState("");
    const [mail, setmail] = useState("");
    const [massages, setMassages] = useState("");

    const nameChange = (e) => {
        const value = e.target.value;
        setName(value);
    };

    const mailChange = (e) => {
        const value = e.target.value;
        setmail(value);
    };
    const massagesChange = (e) => {
        const value = e.target.value;
        setMassages(value);
    };


    const sendEmail = (e) => {
        e.preventDefault();
        emailjs
            .sendForm(

                "service_ttnco5u",
                "template_rfpot2v",
                "#myForm",
                "FhLtO02IwcAuGDfR1"
            )
            .then(
                function (response) {
                    console.log("SUCCESS!", response.status, response.text);
                    if (response.text === "OK") {
                        setName("");
                        setmail("");
                        setMassages("");

                    }
                },
                function (error) {
                    console.log("FAILED...", error);
                }
            );
    };
    return (
        <>

            <div>
                <section className="page-title" style={{ backgroundImage: 'url(assets/images/background/page-title.jpg)' }}>
                    <div className="auto-container">
                        <h2>Contact</h2>
                        <ul className="bread-crumb clearfix">
                            <li><Link to="/">Home</Link></li>
                            <li>Contact</li>
                        </ul>
                    </div>
                </section>
                <section className="contact-info">
                    <div className="auto-container">
                        <div className="inner-container">
                            <div className="row clearfix">
                                {/* Info Column */}
                                <div className="contact-info_column col-lg-4 col-md-6 col-sm-12">
                                    <div className="contact-info_outer">
                                        <div className="contact-info_icon fa-solid fa-location-dot fa-fw" />
                                        <h4 className="contact-info_heading">Our Address</h4>
                                        <div className="contact-info_text"> <a href='https://maps.app.goo.gl/TWNws7ogXPDbmk818' target="_blank" style={{color:"black"}}> 17317 E Farm to Market Road 1431 Leander
                                        TX 78641 – United States</a></div>
                                    </div>
                                </div>
                                {/* Info Column */}
                                <div className="contact-info_column col-lg-4 col-md-6 col-sm-12">
                                    <div className="contact-info_outer">
                                        <div className="contact-info_icon fa-solid fa-phone fa-fw" />
                                        <h4 className="contact-info_heading">Our Phone</h4>
                                        <div className="contact-info_text">(737) 977-0423</div>
                                    </div>
                                </div>
                                {/* Info Column */}
                                <div className="contact-info_column col-lg-4 col-md-6 col-sm-12">
                                    <div className="contact-info_outer">
                                        <div className="contact-info_icon fa-solid fa-envelope fa-fw" />
                                        <h4 className="contact-info_heading">Email address</h4>
                                        <div className="contact-info_text">info@qcicmasjid.org</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="contact-form_box">
                    <div className="auto-container">
                        <h4>Fill in your details and we’ll call you back.</h4>
                        {/* Contact Form */}
                        <div className="contact-form">
                            <form method="post" action="" id="contact-form">
                                <div className="form-group">
                                    <input type="text" name="username" placeholder="Full Name" required />
                                </div>
                                <div className="form-group">
                                    <input type="text" name="email" placeholder="Your Email" required />
                                </div>
                                <div className="form-group">
                                    <textarea className name="message" placeholder="Type your Message" required />
                                </div>
                                <div className="form-group">
                                    {/* Button Box */}
                                    <div className="button-box">
                                        <a to=''>
                                            <button type="submit" className="theme-btn btn-style-four">
                                                <span className="btn-wrap">
                                                    <span className="text-one">Submit</span>
                                                    <span className="text-two">Submit</span>
                                                </span>
                                            </button>
                                        </a>
                                    </div>
                                </div>
                            </form>
                        </div>
                        {/* End Comment Form */}
                    </div>
                </div>
                <section className="map-one container">
                    <div className="map-outer">
                        <div style={{ maxWidth: '100%', overflow: 'hidden', color: 'red', width: 1600, height: 400 }}><div id="g-mapdisplay" style={{ height: '100%', width: '100%', maxWidth: '100%' }}><iframe style={{ height: '100%', width: '100%', border: 0 }} frameBorder={0} src="https://www.google.com/maps/embed/v1/place?q=17317+E+Farm+to+Market+Road+1431+Leander+TX+78641+–+United+States&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8" /></div><a className="google-maps-html" href="https://www.bootstrapskins.com/themes" id="authorize-maps-data">premium bootstrap themes</a><style dangerouslySetInnerHTML={{ __html: "#g-mapdisplay .text-marker{}.map-generator{max-width: 100%; max-height: 100%; background: none;" }} /></div>
                    </div>
                </section>

            </div>

            <br />
            <br />
            <br />
            <br />
            <br />
            <br />


        </>
    )
}

export default ContactUs