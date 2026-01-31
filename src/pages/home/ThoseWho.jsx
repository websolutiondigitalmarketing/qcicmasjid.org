import React from 'react'

const ThoseWho = () => {
    return (
        <>
            <section className="cta-one mt-lg-5">
                <div className="auto-container">
                    <div className="inner-container d-flex justify-content-between align-items-center flex-wrap">
                        <div className="cta-one_bg" style={{ backgroundImage: 'url(assets/images/background/cta-one_bg.png)' }} />
                        {/* <h3 className="cta-one_heading">“Those Who In Charity Spend Of Their Goods By  Night And By Day, In Secret And <br/> In Public, Have Their Reward With Their Lord: On Them Shall <br/> Be No Fear, Nor Shall They Grieve” (Surah Al-Baqarah: 274)</h3> */}
                        <h3 className="cta-one_heading">Make A Difference In Your Community</h3>
                        <div className="cta-one_button">
                            <a to="contact.html" className="theme-btn btn-style-one">
                                <span className="btn-wrap">
                                    <span className="text-one">
                                    Construction</span>
                                    <span className="text-two">Construction</span>
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default ThoseWho