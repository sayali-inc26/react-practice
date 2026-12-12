
import "./CommonProductCard.css";

import { Dot } from "lucide-react";

import categoryProductData from "../../components/data/categoryProductData";

export default function CommonProductCard({ products }) {

    if (!products || products.length === 0) {
        return <p>No products available</p>;
    }

    // if (!group) {
    //     return <p>Section not found</p>;
    // }

    return (
        <div className="common-products-section">

            <div className="common-product-cards">

                {products.map((product, productIndex) => (

                    <div className="common-product-card" key={productIndex}>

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
                                For all skin types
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

                        <button className="common-add-cart">
                            Add to cart
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}
