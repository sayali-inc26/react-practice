
import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";

import "./NewbiesSection.css";

import newbie1 from "../../../../../assets/homePage/newbies/newbie1.webp";
import newbie2 from "../../../../../assets/homePage/newbies/newbie2.webp";
import newbie3 from "../../../../../assets/homePage/newbies/newbie3.webp";
import newbie4 from "../../../../../assets/homePage/newbies/newbie4.webp";
import newbie5 from "../../../../../assets/homePage/newbies/newbie5.webp";

const newbieCards = [
    {
        image: newbie1,
        title: "Refresh+ Sugar Baddie Perfume Body Mist 150 ml",
        rating: "4.3",
        reviews: "160 reviews",
        costPrice: "599",
        discountedPrice: "509",
        discount: "15"
    },
    {
        image: newbie2,
        title: "3-in-1 Tinted Sun Serum - Caramel | 50g",
        rating: "4.8",
        reviews: "35 reviews",
        costPrice: "549",
        discountedPrice: "467",
        discount: "15"
    },
    {
        image: newbie3,
        title: "Glow+ Dewy Gel Sunscreen SPF 50+",
        rating: "4.7",
        reviews: "3058 reviews",
        costPrice: "599",
        discountedPrice: "509",
        discount: "15"
    },
    {
        image: newbie4,
        title: "Hydrating Face Moisturizer",
        rating: "4.6",
        reviews: "120 reviews",
        costPrice: "499",
        discountedPrice: "424",
        discount: "15"
    },
    {
        image: newbie5,
        title: "Daily Care Skin Essentials",
        rating: "4.5",
        reviews: "200 reviews",
        costPrice: "399",
        discountedPrice: "339",
        discount: "15"
    }
];

export default function NewbiesSection() {

    const [currentIndex, setCurrentIndex] = useState(0);

    const currentCard = newbieCards[currentIndex];

    const nextIndex = (currentIndex + 1) % newbieCards.length;

    const nextCard = newbieCards[nextIndex];

    const prevSlide = () => {
        setCurrentIndex(
            (currentIndex - 1 + newbieCards.length) % newbieCards.length
        );
    };

    const nextSlideHandler = () => {
        setCurrentIndex(
            (currentIndex + 1) % newbieCards.length
        );
    };

    return (
        <div className="newbie-section">

            <h2 className="newbie-section-title">
                Meet the Newbies in Town
            </h2>

            <img
                className="newbie-background"
                src="https://aqualogica.in/cdn/shop/files/Desktop-New-Launch-BG-Image.png?v=1787032028&width=600"
                alt=""
            />

            <div className="newbie-overlay-card-section">

                <div className="newbie-product-cards">

                    {[currentCard, nextCard].map((product) => (

                        <div className="newbie-product-card" key={product.image}>

                            <div className="newbie-product-image">

                                <img
                                    src={product.image}
                                    alt={product.title}
                                />

                            </div>

                            <h4>{product.title}</h4>

                            <div className="newbie-rating-review">

                                <p className="newbie-rating">
                                    ⭐ {product.rating}
                                </p>

                                <p className="newbie-review">
                                    {product.reviews}
                                </p>

                            </div>

                            <div className="newbie-price">

                                <h2>₹{product.discountedPrice}</h2>

                                <del>₹{product.costPrice}</del>

                                <span>{product.discount}% OFF</span>

                            </div>

                            <button className="newbie-add-cart">
                                Add to cart
                            </button>

                        </div>

                    ))}

                </div>

                <button
                    className="newbie-slider-arrow newbie-prev-arrow"
                    onClick={prevSlide}
                >
                    <ChevronLeft size={22} />
                </button>

                <button
                    className="newbie-slider-arrow newbie-next-arrow"
                    onClick={nextSlideHandler}
                >
                    <ChevronRight size={22} />
                </button>

            </div>

        </div>
    );
}
