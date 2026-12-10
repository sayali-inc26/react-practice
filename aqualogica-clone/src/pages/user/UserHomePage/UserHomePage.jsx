import "./UserHomePage.css"
import { useState } from "react";

import {
    ArrowLeft,
    ArrowRight

} from "lucide-react";

import Navbar from "../../../components/Navbar/Navbar";
import ProductCard from "./components/ProductCard/ProductCard";
import Categories from "./components/Categories/Categories";
import FreshOnFeedSection from "./components/FreshOnFeedSection/FreshOnFeedSection";

import banner1 from "../../../assets/homePage/banner/banner1.avif";
import banner2 from "../../../assets/homePage/banner/banner2.avif";
import banner3 from "../../../assets/homePage/banner/banner3.avif";
import banner4 from "../../../assets/homePage/banner/banner4.avif";

const images = [banner1, banner2, banner3, banner4]

export default function UserHomePage() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((currentIndex + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex(
            (currentIndex - 1 + images.length) % images.length
        );
    };

    return (
        <>
            <div className="home-banner">

                <Navbar />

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

                <Categories/>

                <FreshOnFeedSection/>

                 <ProductCard sectionIndex={1} />

                 <ProductCard sectionIndex={2} />

                  <ProductCard sectionIndex={3} />


            </div>
        </>
    );

}