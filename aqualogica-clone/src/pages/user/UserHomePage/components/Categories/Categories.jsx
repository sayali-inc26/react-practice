
import "./Categories.css";

import { ArrowRight } from "lucide-react";

import cleansers from "../../../../../assets/homePage/cards/cleansers.webp";
import moisturisers from "../../../../../assets/homePage/cards/moisturisers.webp";
import perfume from "../../../../../assets/homePage/cards/Perfume.webp";
import serum from "../../../../../assets/homePage/cards/Serum.webp";
import sunscreens from "../../../../../assets/homePage/cards/sunscreens.webp";

const categoryImages = [
    {
        image: sunscreens,
        title: "Sunscreen",
        subTitle: "Glow with tan protection"
    },
    {
        image: perfume,
        title: "Fragrance",
        subTitle: "Your skin friendly scent buddy"
    },
    {
        image: moisturisers,
        title: "Moisturisers",
        subTitle: "Dive into water light hydration"
    },
    {
        image: cleansers,
        title: "Cleansers",
        subTitle: "Cleanse soft. Hydrate hard."
    },
    {
        image: serum,
        title: "Serum",
        subTitle: "Your daily dose of dewy glow"
    }
];

export default function Categories() {

    return (

        <div className="category-genzSec">
            <div className="product-categories">

                <div className="category-list">

                    {categoryImages.map((category, index) => (

                        <div className="productCategory-image" key={index}>

                            <img
                                src={category.image}
                                alt={category.title}
                            />

                            <div className="image-text">

                                <div>
                                    <p className="title">
                                        {category.title}
                                    </p>

                                    <p className="subTitle">
                                        {category.subTitle}
                                    </p>
                                </div>

                                <button className="category-arrow">
                                    <ArrowRight size={25} />
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

            <div className="genZ-sec">
                <div className="text-section">
                    <div className="heading">
                        <div>
                            <p>Made with</p>
                            <p>Made for</p>
                        </div>
                        <img src="https://aqualogica.in/cdn/shop/files/Group_1410132712.png?v=1780299227&width=400" alt="" />
                    </div>

                    <p>We don't believe in simply marketing to Gen Z. We partner with them. From community feedback to clinical testing on Gen Z skin, every formula is shaped by the people it's made for. The result? Lightweight, high performance skincare that's as real as the generation behind it.</p>
                    <div className="trustedby">
                        <h4>Trusted by.</h4>
                        <p>Rebel Kid</p>
                    </div>
                </div>
                <div className="image-section">
                    <img src="https://aqualogica.in/cdn/shop/files/For-GenZ-Sunscreen.jpg?v=1786958907&width=600" alt="" />
                    <img src="https://aqualogica.in/cdn/shop/files/For-GenZ-Moisturizer.jpg?v=1786958907&width=600" alt="" />
                </div>
            </div>
        </div>

    );
}
