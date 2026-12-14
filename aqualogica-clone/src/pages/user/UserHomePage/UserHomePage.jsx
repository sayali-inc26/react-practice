import "./UserHomePage.css"
import { useState } from "react";

import {
    ArrowLeft,
    ArrowRight

} from "lucide-react";

import OfferMarquee from "../../../components/OfferMarquee/OfferMarquee";
import Navbar from "../../../components/Navbar/Navbar";
import ProductCard from "./components/ProductCard/ProductCard";
import Categories from "./components/Categories/Categories";
import FreshOnFeedSection from "./components/FreshOnFeedSection/FreshOnFeedSection";
import SkincareSection from "./components/SkincareSection/SkincareSection";
import NewbiesSection from "./components/NewbiesSection/NewbiesSection";
import Footer from "../../../components/Footer/Footer";

// import UserCartSidebar from "../UserCartSidebar/UserCartSidebar";

import banner1 from "../../../assets/homePage/banner/banner1.avif";
import banner2 from "../../../assets/homePage/banner/banner2.avif";
import banner3 from "../../../assets/homePage/banner/banner3.avif";
import banner4 from "../../../assets/homePage/banner/banner4.avif";

const images = [banner1, banner2, banner3, banner4]

export default function UserHomePage() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // const [showCart, setShowCart] = useState(false);

    const nextSlide = () => {
        setCurrentIndex((currentIndex + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex(
            (currentIndex - 1 + images.length) % images.length
        );
    };

    return (
        <div className="user-home-page">

            <OfferMarquee />

            <Navbar />

            {/* {showCart && (
                <UserCartSidebar
                    closeCart={() => setShowCart(false)}
                />
            )} */}


            {/* Reserve navbar space */}
            {/* <div className="navbar-space"></div> */}

            <div className="home-banner">

                <div className="carousel">

                    <img
                        src={images[currentIndex]}
                        alt="Carousel"
                        className="carousel-image"
                    />

                    <button onClick={prevSlide} className="prev">
                        <ArrowLeft size={21} />
                    </button>

                    <button onClick={nextSlide} className="next">
                        <ArrowRight size={21} />
                    </button>

                    <div className="dots">
                        {images.map((image, index) => (
                            <span
                                key={index}
                                className={
                                    currentIndex === index
                                        ? "dot active"
                                        : "dot"
                                }
                                onClick={() => setCurrentIndex(index)}
                            />
                        ))}
                    </div>

                </div>

                <ProductCard sectionIndex={0} />

                <Categories />

                <FreshOnFeedSection />

                <ProductCard sectionIndex={1} />

                <SkincareSection />

                <ProductCard sectionIndex={2} />

                <NewbiesSection />

                <ProductCard sectionIndex={3} />
                
                <Footer />

            </div>

        </div>

    );

}