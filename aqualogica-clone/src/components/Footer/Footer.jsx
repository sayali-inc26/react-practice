import "./Footer.css"

import youtube from "../../assets/homePage/footer/youtube.png"
import playstore from "../../assets/homePage/footer/playStore.png"
import logo from "../../assets/homePage/Aqualogica_LOGO.svg"


export default function Footer() {
    return (
        <>
            <div className="footer-main-card">

                <div className="slidingFeatures">

                    <div className="slidingFeatures-track">

                        {[1, 2].map((item) => (
                            <div className="slidingFeatures-content" key={item}>
                                <span>Blend of Actives & Fruits</span>
                                <span>•</span>
                                <span>Lightweight Hydration</span>
                                <span>•</span>
                                <span>Tested on GenZ</span>
                                <span>•</span>
                                <span>Blend of Actives & Fruits</span>
                                <span>•</span>
                                <span>Lightweight Hydration</span>
                                <span>•</span>
                                <span>Tested on GenZ</span>
                                <span>•</span>
                            </div>
                        ))}

                    </div>

                </div>

                <div className="footer-section1">
                    <div className="apps">
                        <div className="logos">
                            <div>
                                <img src="https://cdn-icons-png.flaticon.com/512/20/20673.png" alt="" />
                            </div>
                            <div>
                                <img src="https://static.vecteezy.com/system/resources/thumbnails/023/986/885/small/instagram-logo-instagram-logo-transparent-instagram-icon-transparent-free-free-png.png" alt="" />
                            </div>
                            <div>
                                <img src="https://img.magnific.com/free-vector/new-2023-twitter-logo-x-icon-design_1017-45418.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
                            </div>
                            <div>
                                <img src={youtube} alt="" />
                            </div>
                        </div>
                        <p>Get the app to track your order status smoothly</p>

                        <img src={playstore} alt="" />

                        <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/3840px-Download_on_the_App_Store_Badge.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" alt="" />
                    </div>

                    <div className="list my-account">
                        <h5>My Account</h5>
                        <ul>
                            <li>My profile</li>
                            <li>My Orders</li>
                            <li>Manage Addresses</li>
                            <li>Request replacement/Return</li>
                        </ul>
                    </div>

                    <div className="list about">
                        <h5>About</h5>
                        <ul>
                            <li>Why Aqualogica</li>
                            <li>Our Science</li>
                            <li>Ingredients</li>
                        </ul>
                    </div>

                    <div className="list information">
                        <h5>Information</h5>
                        <ul>
                            <li>Contact Us</li>
                            <li>Terms & Conditions</li>
                            <li>Privacy Policy</li>
                            <li>Return Policy</li>
                            <li>Blogs</li>
                        </ul>
                    </div>
                </div>

                <img src="https://aqualogica.in/cdn/shop/files/Frame_1410132427_a9c42573-9c9b-43de-9914-e513e6b93233.png?v=1787050781&width=1600" alt="" />

                <div className="footer-section-bottom">

                    <div className="copyrightText">
                        <p>© 2026 Honasa Consumer Limited. All rights reserved.</p>

                        <ul>
                            <li>Honasa Consumer Limited</li>
                            <li>Registered Office: Unit No. 404, 4th Floor, City Centre, Plot No. 05, Sector-12, Dwarka, New Delhi – 110075</li>
                            <li>CIN: L74999DL2016PLC306016</li>
                            <li>Contact: 011-44123544</li>

                        </ul>
                    </div>

                    <div className="company-logos">
                        <img src="https://aqualogica.in/cdn/shop/files/Frame.png?v=1781813524&width=100" alt="" />
                        <img src="https://aqualogica.in/cdn/shop/files/Frame_1.png?v=1781813524&width=100" alt="" />
                        <img src="https://aqualogica.in/cdn/shop/files/Frame_2.png?v=1781813524&width=100" alt="" />
                        <img src="https://aqualogica.in/cdn/shop/files/Frame_3.png?v=1781813525&width=100" alt="" />
                        <img src="https://aqualogica.in/cdn/shop/files/Frame_4.png?v=1781813524&width=100" alt="" />
                        <img src="https://aqualogica.in/cdn/shop/files/Frame_6.png?v=1781813525&width=100" alt="" />
                        <img src="https://aqualogica.in/cdn/shop/files/Frame_5.png?v=1781813524&width=100" alt="" />
                    </div>

                </div>
            </div>
        </>
    )
}