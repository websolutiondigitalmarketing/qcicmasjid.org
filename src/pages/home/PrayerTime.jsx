import React from 'react'

const PrayerTime = () => {
    return (
        <>
            <section className="prayer-time">
                <div className="auto-container">
                    <div className="inner-container">
                        <h3 className="prayer-time_title">Jumu’ah: Khutbah – 1:45, Salah – 2:15</h3>
                        <table>
                            <tbody>
                                
                                <tr style={{background:"#002046"}}>
                                    <td style={{color:"white", textAlign:"center"}}> <b>Prayer </b></td>
                                    <td style={{color:"white", textAlign:"center"}}><b>Adhan </b></td>
                                    <td style={{color:"white", textAlign:"center"}}><b>Iqamah </b></td>
                                </tr>
                                <tr>
                                    <td style={{textAlign:"center"}}><b>Fajr</b></td>
                                    <td style={{textAlign:"center"}}>5:40AM</td>
                                    <td style={{textAlign:"center"}}>6:00AM</td>
                                </tr>
                                <tr>
                                    <td style={{textAlign:"center"}}><b>Zuhr</b></td>
                                    <td style={{textAlign:"center"}}>1:06PM</td>
                                    <td style={{textAlign:"center"}}>1:30PM</td>
                                </tr>
                                <tr>
                                    <td style={{textAlign:"center"}}><b>Maghrib</b></td>
                                    <td style={{textAlign:"center"}}>7:14PM</td>
                                    <td style={{textAlign:"center"}}>7:19PM</td>
                                </tr>
                                <tr>
                                    <td style={{textAlign:"center"}}><b>Isha</b></td>
                                    <td style={{textAlign:"center"}}>8:26PM</td>
                                    <td style={{textAlign:"center"}}>8:50PM</td>
                                </tr>
                                <tr>
                                    <td style={{textAlign:"center"}}><b>Jummah 1</b></td>
                                    <td style={{textAlign:"center"}}>12:15 PM</td>
                                    <td style={{textAlign:"center"}}>-</td>
                                </tr>
                                <tr>
                                    <td style={{textAlign:"center"}}><b>Jummah 2</b></td>
                                    <td style={{textAlign:"center"}}>1:30PM</td>
                                    <td style={{textAlign:"center"}}>-</td>
                                </tr>
                            </tbody></table>
                        <div className="makkah-timezone">Fajr: 6:30 AM,  Zuhr: 2:15 PM, Asr: 6:30 PM, Maghrib: Jamaah will be 5 Minutes after Sunset (7:50 pm ), Isha: 9:15 PM</div>
                        <br />
                    </div>
                </div>
            </section>
            {/* <section className="prayer-time">
                <div className="auto-container">
                    <div className="inner-container">
                        <h3 className="prayer-time_title">Jumu’ah: Khutbah – 1:45, Salah – 2:15</h3>
                        <div className="prayer-time_list">
                            <div className="prayer-daytime">Fajr <span>6 : 30 AM</span></div>
                            <div className="prayer-daytime">Dhuhr <span>2:15 PM</span></div>
                            <div className="prayer-daytime">Asr <span>6:30 PM</span></div>
                            <div className="prayer-daytime">Sunset <span>7:50 PM</span></div>
                            <div className="prayer-daytime">Isha <span>9: 15 PM</span></div>
                            <div className="prayer-daytime">Jummuah <span>1:45 PM</span></div>
                        </div>
                        <div className="makkah-timezone">Fajr: 6:30 AM,  Zuhr: 2:15 PM, Asr: 6:30 PM, Maghrib: Jamaah will be 5 Minutes after Sunset (7:50 pm ), Isha: 9:15 PM</div>
                        <br />
                    </div>
                </div>
            </section> */}




        </>
    )
}

export default PrayerTime