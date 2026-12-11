
import "./SkincareSection.css";

import { useState } from "react";

import {
    ArrowLeft,
    ArrowRight
} from "lucide-react";

const skincareCardData = [
    {
        image: "https://aqualogica.in/cdn/shop/files/Artboard_8.jpg?v=1784721483&width=1000",
        title: "Lightweight Hydration",
        subtitle: "Made to blend in, never blend you out. Infused with water light gel texture, our formulations sink right in, leaving behind nothing but healthy, happy looking skin."
    },
    {
        image: "https://aqualogica.in/cdn/shop/files/Artboard_5_1.jpg?v=1784721390&width=1000",
        title: "Blend of Actives and Fruits",
        subtitle: "The best of both worlds, bottled! We pair high performance actives with vitamin rich fruits to give your skin the wholesome treat it deserves."
    },
    {
        image: "https://aqualogica.in/cdn/shop/files/Artboard_1_79d04089-1641-42e7-a566-c70c3bc1619a.jpg?v=1784721448",
        title: "Tested for GenZ",
        subtitle: "Made for the generation that expects more from skincare. Every formula is tested on Gen Z skin, so it delivers exactly what it wants: effective ingredients, lightweight textures, and zero compromises."
    }
];

export default function SkincareSection() {

    const [currentIndex, setCurrentIndex] = useState(0);

    const currentCard = skincareCardData[currentIndex];

    const nextIndex = (currentIndex + 1) % skincareCardData.length;

    const nextCard = skincareCardData[nextIndex];

    // Previous slide
    const prevSlide = () => {
        setCurrentIndex(
            (currentIndex - 1 + skincareCardData.length) %
            skincareCardData.length
        );
    };

    // Next slide
    const nextSlideHandler = () => {
        setCurrentIndex(
            (currentIndex + 1) % skincareCardData.length
        );
    };

    return (
        <div className="skincare-section">

            <h2>
                Skincare that <span>Gets You</span>
            </h2>

            <p className="skincare-subtitle">
                Our Love Language for You. Three magical words
                that we swear by, every single day
            </p>

            <div className="cards-section">

                <div className="skincare-image">

                    <img
                        src={currentCard.image}
                        alt={currentCard.title}
                    />

                </div>

                {/* Current card content */}

                <div className="skincare-content">

                    <div className="main-content">

                        <h2>{currentCard.title}</h2>

                        <p>{currentCard.subtitle}</p>

                    </div>

                    {/* Navigation arrows */}

                    <div className="slider-arrows">

                        <button onClick={prevSlide}>
                            <ArrowLeft size={40} />
                        </button>

                        <button onClick={nextSlideHandler}>
                            <ArrowRight size={40} />
                        </button>

                    </div>

                    {/* Next card preview */}

                    <div className="next-card">

                        <p>
                            {nextCard.subtitle}
                        </p>

                        <img
                            src={nextCard.image}
                            alt={nextCard.title}
                        />

                    </div>

                </div>

            </div>

        </div>
    );
}
