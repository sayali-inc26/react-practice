
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import { addToCart } from "../../../redux/cartSlice";

import OfferMarquee from "../../../components/OfferMarquee/OfferMarquee";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";

import CustomerReviews from "./components/CustomerReviews/CustomerReviews";
import BottomBar from "./components/BottomBar/BottomBar";
import UserCartSidebar from "../../user/UserCartSidebar/UserCartSidebar";

import "./ProductDetailsPage.css";

export default function ProductDetailsPage() {

    const dispatch = useDispatch();

    const selectedProduct = useSelector(
        (state) => state.product.selectedProduct
    );

    const [size, setSize] = useState("single");

    const [showCart, setShowCart] = useState(false);


    if (!selectedProduct) {
        return <h2>Product not found</h2>;
    }


    // Selected size prices

    const unitPrice = size === "single"
        ? Number(selectedProduct.discountedPrice)
        : Number(selectedProduct.packOf2Price ?? 398);

    const originalPrice = size === "single"
        ? Number(selectedProduct.costPrice)
        : Number(selectedProduct.packOf2CostPrice ?? 498);


    // Add product to Redux cart

    const handleAddToCart = () => {

        dispatch(addToCart({

            product: selectedProduct,

            size: size,

            sizeLabel: size === "single"
                ? "Single Pack"
                : "Pack of 2",

            weight: size === "single"
                ? selectedProduct.weight
                : `${selectedProduct.weight} x 2`,

            unitPrice: unitPrice,

            originalPrice: originalPrice

        }));

        // Open cart sidebar

        setShowCart(true);

    };


    return (
        <>

            <OfferMarquee />

            <Navbar />

            <div className="product-page">

                <div className="product">

                    {/* Product Image */}

                    <div className="product-image">

                        <span className="offer-tag">
                            Buy 2 @ 749 + Free Gift
                        </span>

                        <img
                            src={selectedProduct.image}
                            alt={selectedProduct.title}
                        />

                        <button className="next-image">
                            ❯
                        </button>

                    </div>


                    {/* Product Information */}

                    <div className="product-info">

                        <h1>{selectedProduct.title}</h1>

                        <p className="rating">
                            ⭐ {selectedProduct.rating}
                            {" | "}
                            <span>{selectedProduct.reviews} reviews</span>
                        </p>

                        <p className="content">
                            Net content: <b>{selectedProduct.weight}</b>
                        </p>


                        {/* Price */}

                        <div className="price">

                            <h2>₹{unitPrice}</h2>

                            <del>₹{originalPrice}</del>

                            <span>
                                {Math.round(
                                    ((originalPrice - unitPrice) / originalPrice) * 100
                                )}% off
                            </span>

                            <i>Incl. of all taxes</i>

                        </div>


                        {/* Size Selection */}

                        <h3>Select Size</h3>

                        <div className="sizes">

                            <div
                                className={`size-card ${size === "single" ? "active" : ""}`}
                                onClick={() => setSize("single")}
                            >

                                {size === "single" && (
                                    <span className="check">✓</span>
                                )}

                                <p>Single Pack ({selectedProduct.weight})</p>

                                <h3>₹{selectedProduct.discountedPrice}</h3>

                                <small>USP: ₹2.22 / ml</small>

                            </div>


                            <div
                                className={`size-card ${size === "double" ? "active" : ""}`}
                                onClick={() => setSize("double")}
                            >

                                {size === "double" && (
                                    <span className="check">✓</span>
                                )}

                                <p>Pack of 2 ({selectedProduct.weight})</p>

                                <h3>₹{selectedProduct.packOf2Price ?? 398}</h3>

                                <small>USP: ₹1.99 / ml</small>

                            </div>

                        </div>


                        <p className="tax">
                            Prices are inclusive of all taxes
                        </p>


                        {/* Available Offers */}

                        <div className="offers">

                            <h3>Available offers</h3>

                            <div className="offer-list">

                                <div className="offer-card">
                                    <b>BUY 2 @ 749 + 1 FREEBIE</b>
                                    <p>EXTRAA</p>
                                </div>

                                <div className="offer-card">
                                    <b>Buy 2 Get 2 FREE</b>
                                    <p>B2G2</p>
                                </div>

                            </div>

                        </div>


                        {/* Add to Cart */}

                        <button
                            className="cart-btn"
                            onClick={handleAddToCart}
                        >
                            Add to Cart
                        </button>

                    </div>

                </div>


                {/* Your Existing Our Constants Section */}

                <div className="our-constants">

                    <img
                        className="background"
                        src="https://aqualogica.in/cdn/shop/files/ConstantBG.png?v=1755762087"
                        alt=""
                    />

                    <div className="image-overlay-content">

                        <p>Our Constants</p>

                        <img
                            className="image-content"
                            src="https://aqualogica.in/cdn/shop/files/icons-_desktop_9a44e669-1235-4899-a010-0ebf13126018.png?v=1754916921"
                            alt=""
                        />

                    </div>

                </div>


                <div className="ask-aqua"></div>

            </div>


            {/* Customer Reviews */}

            <CustomerReviews />


            <Footer />


            {/* Bottom Bar */}

            <BottomBar
                onAddToCart={handleAddToCart}
                price={unitPrice}
                originalPrice={originalPrice}
            />


            {/* Cart Sidebar */}

            {showCart && (
                <UserCartSidebar
                    closeCart={() => setShowCart(false)}
                />
            )}

        </>
    );
}
