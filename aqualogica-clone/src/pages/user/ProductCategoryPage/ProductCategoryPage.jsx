import { useSelector } from "react-redux";

import { useDispatch } from "react-redux";
import { setProduct } from "../../../redux/productSlice";


import "./ProductCategoryPage.css";

import OfferMarquee from "../../../components/OfferMarquee/OfferMarquee";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";

import CommonProductCard from "../../../components/CommonProductCard/CommonProductCard";

import categoryProductData from "../../../components/data/categoryProductData";


export default function ProductCategoryPage() {

    const dispatch = useDispatch();

    const handleProductClick = (product) =>{

        dispatch(setProduct(product));

        navigator("/product-category/productDetails/:id")
    }

    const selectedCategory = useSelector(
        (state) => state.category.selectedCategory
    );

    // Compare Redux category with data title
    const categoryData = categoryProductData.find(
        (item) => item.title === selectedCategory
    );

    // If no matching category is found
    if (!categoryData) {
        return <h2>Category not found</h2>;
    }

    return (
        <>
            <OfferMarquee />

            <Navbar />

            <div className="product-category-page">

                {/* Matching Category Banner */}

                <div className="category-banner-image">

                    <img
                        src={categoryData.bannerImage}
                        alt={categoryData.title}
                    />

                    <svg
                        className="banner-wave"
                        viewBox="0 0 1440 45"
                        preserveAspectRatio="none"
                    >
                        <path
                            d="M0 10 C40 25 80 30 120 18 C160 5 200 5 240 18 C280 30 320 30 360 18 C400 5 440 5 480 18 C520 30 560 30 600 18 C640 5 680 5 720 18 C760 30 800 30 840 18 C880 5 920 5 960 18 C1000 30 1040 30 1080 18 C1120 5 1160 5 1200 18 C1240 30 1280 30 1320 18 C1360 5 1400 5 1440 10 L1440 45 L0 45 Z"
                            fill="white"
                        />
                    </svg>

                </div>

                {/* Matching Category Products */}

                <div className="categor-items-main">

                    <p>{categoryData.title}</p>

                    <CommonProductCard
                        products={categoryData.product}
                    />

                </div>

            </div>

            <Footer />
        </>
    );
}