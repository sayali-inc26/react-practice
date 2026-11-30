
import { useState } from "react";
import { useSelector } from "react-redux";
import {
    Stethoscope,
    MapPin,
    Languages,
    CalendarDays,
    UserRound
} from "lucide-react";

import HomePageTopbar from "../../../utils/topbar/HomePageTopbar";
import HomePageNavbar from "../HomePage/components/homepageNavbar/HomePageNavbar";
import Footer from "../../../utils/footer/Footer";

import "./DoctorDetails.css";

export default function DoctorDetails() {

    const doctor = useSelector(
        (state) => state.doctor.selectedDoctor
    );

    const [activeTab, setActiveTab] = useState("about");
    const [activePage, setActivePage] = useState(1);
    const [openFaq, setOpenFaq] = useState(null);
    const [showDescription, setShowDescription] = useState(false);

    if (!doctor) {
        return <h2>Doctor details not found!</h2>;
    }

    return (
        <>
            <HomePageTopbar />
            <HomePageNavbar />

            {/* DOCTOR PROFILE */}

            <section className="doctorProfile">

                <div className="profileLeft">

                    <img
                        src={doctor.image}
                        alt={doctor.name}
                    />

                    <div className="profileInfo">

                        <h1>{doctor.name}</h1>

                        <h3>{doctor.speciality}</h3>

                        <p>
                            <Stethoscope size={20} />
                            {doctor.qualification}
                        </p>

                        <p>
                            <MapPin size={20} />
                            {doctor.location}
                        </p>

                        <p>
                            <strong>▦</strong>
                            {doctor.branch}
                        </p>

                        <p>
                            <Languages size={20} />
                            {doctor.languages}
                        </p>

                    </div>

                </div>

                <div className="profileRight">

                    <button>Book Appointment</button>

                    <button>Book Online Consultation</button>

                    <button>Request A Callback</button>

                </div>

            </section>


            {/* ABOUT DOCTOR, FAQ AND MEMBERSHIP */}

            {/* <section className="aboutSection">

                <div className="doctorTabs">

                    <button
                        className={activeTab === "about" ? "active" : ""}
                        onClick={() => setActiveTab("about")}
                    >
                        About Doctor
                    </button>

                    <button
                        className={activeTab === "faqs" ? "active" : ""}
                        onClick={() => setActiveTab("faqs")}
                    >
                        FAQs
                    </button>

                    <button
                        className={activeTab === "membership" ? "active" : ""}
                        onClick={() => setActiveTab("membership")}
                    >
                        Membership
                    </button>

                </div>

                <div className="aboutContent">

                    {activeTab === "about" && (

                        <div className="aboutText">

                            {(doctor.about || []).map((item, index) => (
                                <p key={index}>{item}</p>
                            ))}

                        </div>

                    )}

                    {activeTab === "faqs" && (

                        <div className="faqContent">

                            {(doctor.faqs || []).map((faq, index) => (

                                <div className="faqItem" key={index}>

                                    <div
                                        className="faqQuestion"
                                        onClick={() =>
                                            setOpenFaq(
                                                openFaq === index ? null : index
                                            )
                                        }
                                    >
                                        <h3>{faq.question}</h3>
                                        <span>
                                            {openFaq === index ? "−" : "+"}
                                        </span>
                                    </div>

                                    {openFaq === index && (
                                        <p>{faq.answer}</p>
                                    )}

                                </div>

                            ))}

                        </div>

                    )}

                    {activeTab === "membership" && (

                        <div className="membershipContent">

                            {(doctor.membership || []).map((item, index) => (
                                <p key={index}>• {item}</p>
                            ))}

                        </div>

                    )}

                    <div className="registration">

                        <h2>Registration</h2>

                        <p>{doctor.registration}</p>

                    </div>

                </div>

            </section> */}


            {/* PATIENT TESTIMONIALS */}

            {/* <section className="testimonialSection">

                <p className="sectionSubtitle">
                    What our customers are saying about:
                </p>

                <h2>{doctor.name}</h2>

                <div className="testimonialGrid">

                    {(doctor.testimonials || []).map((item, index) => (

                        <div className="testimonialCard" key={index}>

                            <img
                                src={item.image}
                                alt={item.name}
                            />

                            <h3>{item.name}</h3>

                            <div className="testimonialInfo">
                                <span>{doctor.name}</span>
                                <span>{item.location}</span>
                            </div>

                        </div>

                    ))}

                </div>

                <div className="pagination">

                    {[1, 2, 3, 4, 5].map((page) => (

                        <button
                            key={page}
                            className={activePage === page ? "selectedPage" : ""}
                            onClick={() => setActivePage(page)}
                        >
                            {page}
                        </button>

                    ))}

                    <button onClick={() => setActivePage(activePage + 1)}>
                        Next →
                    </button>

                </div>

            </section> */}


            {/* VIDEOS */}

            {/* <section className="videoSection">

                <p className="sectionSubtitle">Videos by</p>

                <h2>{doctor.name}</h2>

                <div className="contentGrid">

                    {(doctor.videos || []).map((video, index) => (

                        <div className="videoCard" key={index}>

                            <a href={video.url}>
                                <img src={video.image} alt={video.title} />
                            </a>

                            <h3>{video.title} - {doctor.name}</h3>

                        </div>

                    ))}

                </div>

            </section> */}


            {/* BLOGS */}
            
            {/* <section className="blogSection">

                <p className="sectionSubtitle">Blogs by:</p>

                <h2>{doctor.name}</h2>

                <div className="contentGrid">

                    {(doctor.blogs || []).map((blog, index) => (

                        <div className="blogCard" key={index}>

                            <img src={blog.image} alt={blog.title} />

                            <div className="blogMeta">
                                <span>
                                    <CalendarDays size={16} />
                                    {blog.date}
                                </span>

                                <span>
                                    <UserRound size={16} />
                                    {doctor.name}
                                </span>
                            </div>

                            <h3>{blog.title}</h3>

                            <a href={blog.url}>Read More →</a>

                        </div>

                    ))}

                </div>

            </section> */}


            {/* SEO DESCRIPTION */}

            {/* <section className="seoSection">

                <div
                    className="seoHeading"
                    onClick={() => setShowDescription(!showDescription)}
                >

                    <h3>
                        {doctor.name} - {doctor.speciality}, {doctor.location} |
                        Cloudnine Hospitals.
                    </h3>

                    <span>{showDescription ? "−" : "+"}</span>

                </div>

                {showDescription && (
                    <p>{doctor.seoDescription}</p>
                )}

            </section> */}

            <Footer />

        </>
    );
}
