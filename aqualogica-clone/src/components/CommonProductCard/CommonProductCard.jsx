import "./CommonProductCard.css";

import { Dot } from "lucide-react";

export default function CommonProductCard({ products, onProductClick }) {

    if (!products || products.length === 0) {
        return <p>No products available</p>;
    }

    return (

        <div className="common-products-section">

            <div className="common-product-cards">

                {products.map((product, productIndex) => (

                    <div
                        className="common-product-card"
                        key={productIndex}
                        onClick={() => onProductClick(product)}
                    >

                        <div className="common-product-image">

                            <img
                                src={product.image}
                                alt={product.title}
                            />

                            <span className="common-offer">
                                {product.badge || "Buy 2 @ 749"}
                            </span>

                        </div>

                        <h4>{product.title}</h4>

                        {product.rating && (

                            <div className="common-rating-review">

                                <p className="common-rating">
                                    ⭐ {product.rating}
                                </p>

                                <p className="common-review">
                                    {product.reviews}
                                </p>

                            </div>

                        )}

                        <div className="common-weight">

                            <p>
                                {product.skinType || "For all skin types"}
                                <Dot size={16} />
                                <span>{product.weight}</span>
                            </p>

                        </div>

                        <div className="common-price">

                            <h2>₹{product.discountedPrice}</h2>

                            {product.costPrice && (
                                <del>₹{product.costPrice}</del>
                            )}

                            {product.discount && (
                                <span>{product.discount}% OFF</span>
                            )}

                        </div>

                        <button
                            className="common-add-cart"
                            onClick={(e) => e.stopPropagation()}
                        >
                            Add to cart
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}