
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import CheckoutPopup from "./components/CheckoutPopup/CheckoutPopup";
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
    BadgePercent,
    Trash2
} from "lucide-react";

import {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
} from "../../../redux/cartSlice";

import "./UserCartSidebar.css";

export default function UserCartSidebar({ closeCart }) {

    const dispatch = useDispatch();

    const [showCheckout, setShowCheckout] = useState(false);

    const cartItems = useSelector(
        (state) => state.cart.cartItems
    );

    const [showSummary, setShowSummary] = useState(false);
    const [showOffers, setShowOffers] = useState(false);


    // Total quantity of all products

    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );


    // Original total price

    const orderTotal = cartItems.reduce(
        (total, item) => total + (item.originalPrice * item.quantity),
        0
    );


    // Total discount

    const totalDiscount = cartItems.reduce(
        (total, item) => total + (
            (item.originalPrice - item.unitPrice) * item.quantity
        ),
        0
    );


    // Shipping

    const shipping = 0;


    // Final payable amount

    const finalAmount = orderTotal - totalDiscount + shipping;


    // Checkout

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

                    <h2>Your cart ({totalQuantity})</h2>

                </div>


                {/* CART CONTENT */}

                <div className="cart-content">

                    {cartItems.length === 0 ? (

                        <div className="empty-cart">
                            <h3>Your cart is empty!</h3>
                            <p>Add some products to continue shopping.</p>
                            <button onClick={closeCart}>
                                Continue Shopping
                            </button>
                        </div>

                    ) : (

                        <>

                            {/* SAVINGS MESSAGE */}

                            <div className="cart-savings">

                                🎉 You saved{" "}
                                <strong>
                                    ₹{totalDiscount.toFixed(2)}
                                </strong>{" "}
                                on this order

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
                                        className={
                                            showOffers
                                                ? "offer-arrow rotate"
                                                : "offer-arrow"
                                        }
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


                            {/* CART ITEMS */}

                            <div className="cart-item-section">

                                <div className="cart-section-title">

                                    <ReceiptText size={25} />

                                    <h3>Cart items ({totalQuantity})</h3>

                                </div>


                                {cartItems.map((item) => (

                                    <div
                                        className="cart-item"
                                        key={item.cartId}
                                    >

                                        {/* Product Image */}

                                        <div className="cart-product-image">

                                            <img
                                                src={item.image}
                                                alt={item.title}
                                            />

                                        </div>


                                        {/* Product Details */}

                                        <div className="cart-product-details">

                                            <h4>{item.title}</h4>

                                            <p>
                                                {item.sizeLabel} ({item.weight})
                                            </p>

                                            <div className="cart-product-price">

                                                ₹{item.unitPrice}

                                                <del>₹{item.originalPrice}</del>

                                                <span>
                                                    {Math.round(
                                                        ((item.originalPrice - item.unitPrice) /
                                                            item.originalPrice) * 100
                                                    )}% OFF
                                                </span>

                                            </div>


                                            {/* Remove Product */}

                                            <button
                                                className="remove-cart-item"
                                                onClick={() => dispatch(
                                                    removeFromCart(item.cartId)
                                                )}
                                            >
                                                <Trash2 size={15} />
                                                Remove
                                            </button>

                                        </div>


                                        {/* Quantity */}

                                        <div className="quantity-control">

                                            <button
                                                onClick={() => dispatch(
                                                    decreaseQuantity(item.cartId)
                                                )}
                                            >
                                                <Minus size={15} />
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                onClick={() => dispatch(
                                                    increaseQuantity(item.cartId)
                                                )}
                                            >
                                                <Plus size={15} />
                                            </button>

                                        </div>

                                    </div>

                                ))}

                            </div>


                            {/* PRICE SUMMARY */}

                            <div className="cart-price-summary">

                                <div className="cart-section-title">

                                    <ReceiptText size={25} />

                                    <h3>Price Summary</h3>

                                </div>


                                <div className="price-row">

                                    <span>Order Total</span>

                                    <strong>
                                        ₹{orderTotal.toFixed(2)}
                                    </strong>

                                </div>


                                <div className="price-row">

                                    <span>Items Discount</span>

                                    <strong className="discount-price">
                                        -₹{totalDiscount.toFixed(2)}
                                    </strong>

                                </div>


                                <div className="price-row">

                                    <span>Shipping</span>

                                    <strong className="free-shipping">
                                        Free
                                    </strong>

                                </div>


                                <div className="price-divider"></div>


                                <div className="price-row total-row">

                                    <strong>To pay</strong>

                                    <strong>
                                        ₹{finalAmount.toFixed(2)}
                                    </strong>

                                </div>

                            </div>

                        </>

                    )}

                </div>


                {/* BOTTOM CHECKOUT BAR */}

                {cartItems.length > 0 && (

                    <div className="cart-bottom">

                        <div className="cart-delivery-message">

                            <span><BadgePercent /></span>

                            Pay online and get faster delivery

                        </div>


                        <div className="checkout-bar">

                            <button
                                className="checkout-price"
                                onClick={() => setShowSummary(!showSummary)}
                            >

                                <span>To Pay</span>

                                <strong>
                                    ₹{finalAmount.toFixed(2)}
                                </strong>

                                {showSummary
                                    ? <ChevronDown size={15} />
                                    : <ChevronUp size={15} />
                                }

                            </button>


                            <button
                                className="checkout-btn"
                                onClick={() => setShowCheckout(true)}
                            >
                                Checkout
                            </button>

                        </div>

                    </div>

                )}


                {/* EXPANDABLE PRICE SUMMARY */}

                {showSummary && cartItems.length > 0 && (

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

                                <strong>
                                    ₹{orderTotal.toFixed(2)}
                                </strong>

                            </div>


                            <div className="price-row">

                                <span>Items Discount</span>

                                <strong className="discount-price">
                                    -₹{totalDiscount.toFixed(2)}
                                </strong>

                            </div>


                            <div className="price-row">

                                <span>Shipping</span>

                                <strong className="free-shipping">
                                    Free
                                </strong>

                            </div>


                            <div className="price-divider"></div>


                            <div className="price-row total-row">

                                <strong>To pay</strong>

                                <strong>
                                    ₹{finalAmount.toFixed(2)}
                                </strong>

                            </div>

                        </div>

                    </div>

                )}

            </div>
            {
                showCheckout && (

                    <CheckoutPopup
                        closeCheckout={() => setShowCheckout(false)}
                    />

                )
            }

        </div>


    );



}
