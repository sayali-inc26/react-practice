
import "./ProductCard.css";

import { Dot } from "lucide-react";

import productData from "../../../../../components/data/productData";

export default function ProductCard({ sectionIndex }) {

    // Access the selected section
    const group = productData[sectionIndex];

    // Check if section exists
    if (!group) {
        return <p>Section not found</p>;
    }

    return (
        <div className="commoncards-section">

            <h2 className="section-heading">
                {group.title}
            </h2>

            <div className="section-products">

                <div className="product-cards">

                    {
                        group.product.map((product, productIndex) => (

                            <div className="product-card" key={productIndex}>

                                <div className="product-image">

                                    <img
                                        src={product.image}
                                        alt={product.title}
                                    />

                                    <span className="offer">
                                        {product.badge || "Buy 2 @ 749"}
                                    </span>

                                </div>

                                <h4>{product.title}</h4>

                                {product.rating && (
                                    <div className="rating-review">

                                        <p className="rating">
                                            ⭐ {product.rating}
                                        </p>

                                        <p className="review">
                                            {product.reviews}
                                        </p>

                                    </div>
                                )}

                                <div className="weight">
                                    <p>
                                        For all skin types
                                        <Dot size={16} />
                                        <span>{product.weight}</span>
                                    </p>
                                </div>

                                <div className="price">

                                    <h2>₹{product.discountedPrice}</h2>

                                    <del>₹{product.costPrice}</del>

                                    <span>{product.discount}% OFF</span>

                                </div>

                                <button className="add-cart">
                                    Add to cart
                                </button>

                            </div>

                        ))
                    }

                </div>

            </div>

        </div>
    );
}
