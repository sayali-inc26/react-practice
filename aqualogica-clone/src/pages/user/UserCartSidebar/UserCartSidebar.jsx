
import { useState } from "react";

import {
    ArrowLeft,
    ChevronRight,
    ChevronUp,
    ChevronDown,
    Ticket,
    ReceiptText,
    Minus,
    Plus,
    X,
    BadgePercent
} from "lucide-react";

import "./UserCartSidebar.css";

export default function UserCartSidebar({ closeCart }) {

    const [quantity, setQuantity] = useState(1);
    const [showSummary, setShowSummary] = useState(false);
    const [showOffers, setShowOffers] = useState(false);

    const price = 599;
    const discount = 89.85;
    const shipping = 0;

    const orderTotal = price * quantity;
    const totalDiscount = discount * quantity;
    const finalAmount = orderTotal - totalDiscount + shipping;

    const increaseQuantity = () => {
        setQuantity(quantity + 1);
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const handleCheckout = () => {
        alert("Proceeding to checkout!");
    };

    return (

        <div className="cart-overlay" onClick={closeCart}>

            <div
                className="cart-sidebar"
                onClick={(e) => e.stopPropagation()}
            >

                {/* HEADER */}

                <div className="cart-header">

                    <button
                        className="cart-back-btn"
                        onClick={closeCart}
                    >
                        <ArrowLeft size={25} />
                    </button>

                    <h2>Your cart</h2>

                </div>


                {/* CART CONTENT */}

                <div className="cart-content">

                    {/* SAVINGS MESSAGE */}

                    <div className="cart-savings">
                        🎉 You saved <strong>₹{totalDiscount.toFixed(2)}</strong> on this order
                    </div>


                    {/* AVAILABLE OFFERS */}

                    <div className="cart-offers">

                        <div
                            className="cart-offer-heading"
                            onClick={() => setShowOffers(!showOffers)}
                        >

                            <div className="cart-offer-title">

                                <Ticket size={25} />

                                <h3>Available offers for you (3)</h3>

                            </div>

                            <ChevronRight
                                size={25}
                                className={showOffers ? "offer-arrow rotate" : "offer-arrow"}
                            />

                        </div>

                        {showOffers && (

                            <div className="cart-offer-details">

                                <div className="offer-item">
                                    <strong>Get 2 Products at ₹699</strong>
                                    <p>Buy any 2 selected products and save more.</p>
                                    <button>View details</button>
                                </div>

                                <div className="offer-item">
                                    <strong>Buy 2 Get 2 Free</strong>
                                    <p>Shop selected products to avail this offer.</p>
                                    <button>View details</button>
                                </div>

                                <div className="offer-item">
                                    <strong>Extra 10% OFF</strong>
                                    <p>Get additional savings on your order.</p>
                                    <button>View details</button>
                                </div>

                            </div>

                        )}

                    </div>


                    {/* CART ITEM */}

                    <div className="cart-item-section">

                        <div className="cart-section-title">

                            <ReceiptText size={25} />

                            <h3>Cart item ({quantity})</h3>

                        </div>

                        <div className="cart-item">

                            <div className="cart-product-image">
                                <img
                                    src="/images/midnight-bloom.png"
                                    alt="Mid Night Bloom Perfume"
                                />
                            </div>

                            <div className="cart-product-details">

                                <h4>Refresh+ Mid Night Bloom Perfume</h4>

                                <p>Mid Night Bloom (Single Pack)</p>

                                <div className="cart-product-price">
                                    ₹{(price - discount).toFixed(2)}
                                    <del>₹{price}</del>
                                    <span>15% OFF</span>
                                </div>

                            </div>

                            <div className="quantity-control">

                                <button onClick={decreaseQuantity}>
                                    <Minus size={15} />
                                </button>

                                <span>{quantity}</span>

                                <button onClick={increaseQuantity}>
                                    <Plus size={15} />
                                </button>

                            </div>

                        </div>

                    </div>


                    {/* PRICE SUMMARY */}

                    <div className="cart-price-summary">

                        <div className="cart-section-title">

                            <ReceiptText size={25} />

                            <h3>Price Summary</h3>

                        </div>

                        <div className="price-row">
                            <span>Order Total</span>
                            <strong>₹{orderTotal.toFixed(2)}</strong>
                        </div>

                        <div className="price-row">
                            <span>Items Discount</span>
                            <strong className="discount-price">
                                -₹{totalDiscount.toFixed(2)}
                            </strong>
                        </div>

                        <div className="price-row">
                            <span>Shipping</span>

                            <div>
                                <strong className="free-shipping">Free</strong>
                                <del>₹49</del>
                            </div>
                        </div>

                        <div className="price-divider"></div>

                        <div className="price-row total-row">
                            <strong>To pay</strong>
                            <strong>₹{finalAmount.toFixed(2)}</strong>
                        </div>

                    </div>

                </div>


                {/* BOTTOM CHECKOUT BAR */}

                <div className="cart-bottom">

                    <div className="cart-delivery-message">
                        <span><BadgePercent/></span>
                        Pay online and get faster delivery
                    </div>

                    <div className="checkout-bar">

                        <button
                            className="checkout-price"
                            onClick={() => setShowSummary(!showSummary)}
                        >

                            <span>To Pay</span>

                            <strong>₹{finalAmount.toFixed(2)}</strong>

                            {showSummary
                                ? <ChevronDown size={15} />
                                : <ChevronUp size={15} />
                            }

                        </button>

                        <button
                            className="checkout-btn"
                            onClick={handleCheckout}
                        >
                            Checkout
                        </button>

                    </div>

                </div>


                {/* EXPANDABLE PRICE SUMMARY */}

                {showSummary && (

                    <div className="summary-overlay">

                        <div
                            className="summary-popup"
                            onClick={(e) => e.stopPropagation()}
                        >

                            <button
                                className="summary-close"
                                onClick={() => setShowSummary(false)}
                            >
                                <X size={22} />
                            </button>

                            <div className="cart-section-title">
                                <ReceiptText size={25} />
                                <h3>Price Summary</h3>
                            </div>

                            <div className="price-row">
                                <span>Order Total</span>
                                <strong>₹{orderTotal.toFixed(2)}</strong>
                            </div>

                            <div className="price-row">
                                <span>Items Discount</span>
                                <strong className="discount-price">
                                    -₹{totalDiscount.toFixed(2)}
                                </strong>
                            </div>

                            <div className="price-row">
                                <span>Shipping</span>
                                <div>
                                    <strong className="free-shipping">Free</strong>
                                    <del>₹49</del>
                                </div>
                            </div>

                            <div className="price-divider"></div>

                            <div className="price-row total-row">
                                <strong>To pay</strong>
                                <strong>₹{finalAmount.toFixed(2)}</strong>
                            </div>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}
