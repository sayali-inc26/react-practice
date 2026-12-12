
import { useSelector } from "react-redux";

import "./BottomBar.css";

export default function BottomBar({
    onAddToCart,
    price,
    originalPrice
}) {

    const product = useSelector(
        (state) => state.product.selectedProduct
    );

    if (!product) {
        return null;
    }

    return (

        <div className="bottom-bar">

            <div className="bottom-image">

                <img
                    src={product.image}
                    alt={product.title}
                />

            </div>


            <div className="bottom-info">

                <p>{product.title}</p>

                <div className="bottom-price">

                    <b>₹{price}</b>

                    <del>₹{originalPrice}</del>

                    <span>
                        {Math.round(
                            ((originalPrice - price) / originalPrice) * 100
                        )}% off
                    </span>

                    <small>Incl. of all taxes</small>

                </div>

            </div>


            <button
                className="bottom-btn"
                onClick={onAddToCart}
            >
                Add to cart - ₹{price}
            </button>

        </div>

    );
}
