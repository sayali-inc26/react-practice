
import { useState } from "react";
import { useSelector } from "react-redux";

import {
    ArrowLeft,
    LockKeyhole,
    ShoppingCart,
    MapPin,
    Ticket,
    CheckCircle,
    CreditCard,
    Wallet,
    Landmark,
    Banknote,
    ChevronDown,
    ChevronRight,
    X,
    Smartphone
} from "lucide-react";

import "./CheckoutPopup.css";

export default function CheckoutPopup({
    closeCheckout,
    address = null,
    onPayment
}) {

    const cartItems = useSelector(
        (state) => state.cart.cartItems
    );

    const [page, setPage] = useState("checkout");

    const [showSummary, setShowSummary] = useState(false);

    const [showCoupons, setShowCoupons] = useState(false);

    const [selectedPayment, setSelectedPayment] = useState("UPI");

    const [couponApplied, setCouponApplied] = useState(false);

    const [editAddress, setEditAddress] = useState(false);

    const [customerAddress, setCustomerAddress] = useState(
        address || {
            name: "",
            phone: "",
            email: "",
            details: "",
            city: "",
            state: "",
            pincode: ""
        }
    );


    // Total number of products

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );


    // Original price

    const orderTotal = cartItems.reduce(
        (total, item) =>
            total + item.originalPrice * item.quantity,
        0
    );


    // Discount

    const itemDiscount = cartItems.reduce(
        (total, item) =>
            total + (
                (item.originalPrice - item.unitPrice) *
                item.quantity
            ),
        0
    );


    // Final amount

    const finalAmount = cartItems.reduce(
        (total, item) =>
            total + item.unitPrice * item.quantity,
        0
    );


    // Payment selection

    const handlePayment = (method) => {

        setSelectedPayment(method);

        if (method === "UPI") {
            setPage("payment");
        }

    };


    const handleContinue = () => {

        if (!customerAddress.name || !customerAddress.phone ||
            !customerAddress.details || !customerAddress.pincode) {

            alert("Please enter your delivery details.");

            setEditAddress(true);

            return;
        }

        if (onPayment) {
            onPayment({
                method: selectedPayment,
                amount: finalAmount,
                address: customerAddress,
                items: cartItems
            });
        } else {
            alert("Payment integration is not connected yet.");
        }

    };


    const handleBack = () => {
        setPage("checkout");
    };


    const updateAddress = (e) => {

        const { name, value } = e.target;

        setCustomerAddress((prev) => ({
            ...prev,
            [name]: value
        }));

    };


    return (

        <div className="checkout-overlay" onClick={closeCheckout}>

            <div
                className="checkout-box"
                onClick={(e) => e.stopPropagation()}
            >

                {/* HEADER */}

                <div className="checkout-header">

                    <button
                        className="back-btn"
                        onClick={page === "payment" ? handleBack : closeCheckout}
                    >
                        <ArrowLeft size={23} />
                    </button>

                    <div className="checkout-logo">

                        <h2>Aqualogica</h2>

                        <small>A Honasa Consumer Brand</small>

                    </div>

                    <div className="secure">

                        100% Secured Payment

                        <LockKeyhole size={13} />

                    </div>

                    <button
                        className="close-btn"
                        onClick={closeCheckout}
                    >
                        <X size={19} />
                    </button>

                </div>


                {/* CHECKOUT PAGE */}

                {page === "checkout" && (

                    <>

                        <div className="free-bar">
                            Free shipping above ₹399
                        </div>


                        <div className="checkout-content">

                            <p className="section-label">
                                DELIVERY DETAILS
                            </p>


                            {/* ORDER SUMMARY */}

                            <div className="checkout-card">

                                <div
                                    className="summary-heading"
                                    onClick={() => setShowSummary(!showSummary)}
                                >

                                    <ShoppingCart size={23} />

                                    <div className="summary-text">

                                        <strong>Order Summary</strong>

                                        <span>
                                            <CheckCircle size={13} />
                                            ₹{itemDiscount.toFixed(2)} saved so far
                                        </span>

                                    </div>

                                    <div className="summary-amount">

                                        <small>{totalItems} items</small>

                                        <strong>
                                            ₹{finalAmount.toFixed(2)}
                                        </strong>

                                    </div>

                                    <ChevronDown
                                        className={showSummary ? "rotate" : ""}
                                        size={19}
                                    />

                                </div>


                                {showSummary && (

                                    <div className="summary-products">

                                        {cartItems.map((item) => (

                                            <div
                                                className="summary-product"
                                                key={item.cartId}
                                            >

                                                <img
                                                    src={item.image}
                                                    alt={item.title}
                                                />

                                                <div>
                                                    <strong>{item.title}</strong>

                                                    <p>
                                                        {item.sizeLabel} · Qty: {item.quantity}
                                                    </p>
                                                </div>

                                                <strong>
                                                    ₹{(item.unitPrice * item.quantity).toFixed(2)}
                                                </strong>

                                            </div>

                                        ))}

                                    </div>

                                )}

                            </div>


                            {/* DELIVERY ADDRESS */}

                            <div className="checkout-card address-card">

                                <div className="address-heading">

                                    <MapPin size={23} />

                                    <div className="address-info">

                                        <strong>Deliver To</strong>

                                        {editAddress ? (

                                            <div className="address-form">

                                                <input
                                                    name="name"
                                                    placeholder="Full name"
                                                    value={customerAddress.name}
                                                    onChange={updateAddress}
                                                />

                                                <input
                                                    name="phone"
                                                    placeholder="Phone number"
                                                    value={customerAddress.phone}
                                                    onChange={updateAddress}
                                                />

                                                <input
                                                    name="email"
                                                    placeholder="Email address"
                                                    value={customerAddress.email}
                                                    onChange={updateAddress}
                                                />

                                                <textarea
                                                    name="details"
                                                    placeholder="House no., street, area"
                                                    value={customerAddress.details}
                                                    onChange={updateAddress}
                                                />

                                                <input
                                                    name="city"
                                                    placeholder="City"
                                                    value={customerAddress.city}
                                                    onChange={updateAddress}
                                                />

                                                <input
                                                    name="state"
                                                    placeholder="State"
                                                    value={customerAddress.state}
                                                    onChange={updateAddress}
                                                />

                                                <input
                                                    name="pincode"
                                                    placeholder="PIN code"
                                                    value={customerAddress.pincode}
                                                    onChange={updateAddress}
                                                />

                                                <button
                                                    className="save-address"
                                                    onClick={() => setEditAddress(false)}
                                                >
                                                    Save Address
                                                </button>

                                            </div>

                                        ) : (

                                            <>

                                                <p>
                                                    {customerAddress.name || "Add your name"}
                                                </p>

                                                <p>
                                                    {customerAddress.details || "Add your delivery address"}
                                                </p>

                                                <p>
                                                    {[customerAddress.city,
                                                    customerAddress.state,
                                                    customerAddress.pincode]
                                                        .filter(Boolean)
                                                        .join(", ")}
                                                </p>

                                                <small>
                                                    {customerAddress.phone}
                                                    {customerAddress.email
                                                        ? ` | ${customerAddress.email}`
                                                        : ""}
                                                </small>

                                            </>

                                        )}

                                    </div>


                                    {!editAddress && (

                                        <button
                                            className="change-btn"
                                            onClick={() => setEditAddress(true)}
                                        >
                                            {customerAddress.name ? "Change" : "Add"}
                                        </button>

                                    )}

                                </div>


                                <div className="shipping-box">

                                    <div>
                                        Free Shipping
                                        <span>Free</span>
                                    </div>

                                </div>

                            </div>


                            {/* OFFERS */}

                            <p className="section-label">
                                OFFERS & REWARDS
                            </p>


                            <div className="checkout-card coupon-card">

                                <div className="coupon-saving">
                                    You saved ₹{itemDiscount.toFixed(2)}
                                </div>

                                <div className="coupon-row">

                                    <Ticket size={23} />

                                    <div className="coupon-info">

                                        <strong>
                                            Save more with "EXTRAA"
                                        </strong>

                                        <p>
                                            {couponApplied
                                                ? "Coupon selected"
                                                : "Apply available coupon"}
                                        </p>

                                    </div>

                                    <button
                                        className="apply-btn"
                                        onClick={() => setCouponApplied(!couponApplied)}
                                    >
                                        {couponApplied ? "Applied" : "Apply"}
                                    </button>

                                </div>


                                <div
                                    className="all-coupons"
                                    onClick={() => setShowCoupons(!showCoupons)}
                                >

                                    <CheckCircle size={19} />

                                    View all coupons

                                    <ChevronRight size={16} />

                                </div>


                                {showCoupons && (

                                    <div className="coupon-details">

                                        <div>
                                            <strong>EXTRAA</strong>
                                            <p>Available promotional offer.</p>
                                        </div>

                                        <button
                                            onClick={() => {
                                                setCouponApplied(true);
                                                setShowCoupons(false);
                                            }}
                                        >
                                            Apply
                                        </button>

                                    </div>

                                )}

                            </div>


                            {/* PAYMENT OPTIONS */}

                            <p className="section-label">
                                PAYMENT OPTIONS
                            </p>

                            <div className="payment-heading">
                                Pay online for faster delivery
                            </div>


                            {/* UPI */}

                            <button
                                className="payment-option"
                                onClick={() => handlePayment("UPI")}
                            >

                                <Smartphone size={22} />

                                <strong>UPI</strong>

                                <span>₹{finalAmount.toFixed(2)}</span>

                            </button>


                            {/* DEBIT / CREDIT CARD */}

                            <button
                                className="payment-option"
                                onClick={() => handlePayment("Debit/Credit Cards")}
                            >

                                <CreditCard size={22} />

                                <strong>Debit/Credit Cards</strong>

                                <span>₹{finalAmount.toFixed(2)}</span>

                                <ChevronRight size={19} />

                            </button>


                            {/* WALLETS */}

                            <button
                                className="payment-option"
                                onClick={() => handlePayment("Wallets")}
                            >

                                <Wallet size={22} />

                                <strong>Wallets</strong>

                                <span>₹{finalAmount.toFixed(2)}</span>

                                <ChevronRight size={19} />

                            </button>


                            {/* NETBANKING */}

                            <button
                                className="payment-option"
                                onClick={() => handlePayment("Netbanking")}
                            >

                                <Landmark size={22} />

                                <strong>Netbanking</strong>

                                <span>₹{finalAmount.toFixed(2)}</span>

                                <ChevronRight size={19} />

                            </button>


                            {/* COD */}

                            <button
                                className="payment-option"
                                onClick={() => handlePayment("Cash on Delivery")}
                            >

                                <Banknote size={22} />

                                <strong>Cash on Delivery</strong>

                                <span>₹{finalAmount.toFixed(2)}</span>

                                <ChevronRight size={19} />

                            </button>


                            {/* CONTINUE BUTTON */}

                            <button
                                className="pay-button"
                                onClick={handleContinue}
                            >
                                Continue · ₹{finalAmount.toFixed(2)}
                            </button>

                        </div>

                    </>

                )}


                {/* PAYMENT PAGE */}

                {page === "payment" && (

                    <div className="payment-page">

                        <div className="payment-total">

                            <Smartphone size={23} />

                            <strong>UPI</strong>

                            <b>₹{finalAmount.toFixed(2)}</b>

                        </div>


                        <div className="qr-section">

                            <div className="qr-placeholder">

                                <Smartphone size={45} />

                                <strong>UPI QR Code</strong>

                                <small>
                                    Payment gateway integration required
                                </small>

                            </div>

                            <p>
                                A secure payment QR code will appear here
                                after connecting your payment gateway.
                            </p>

                        </div>


                        <div className="upi-apps">

                            <p>Scan the QR using any UPI App</p>

                            <div className="upi-icons">
                                <span>Paytm</span>
                                <span>PhonePe</span>
                                <span>GPay</span>
                                <span>BHIM</span>
                            </div>

                        </div>


                        <div className="other-payments">

                            {["Debit/Credit Cards", "Wallets", "Netbanking", "Cash on Delivery"].map(
                                (method) => (

                                    <button
                                        className="payment-option"
                                        key={method}
                                        onClick={() => {
                                            setSelectedPayment(method);
                                            setPage("checkout");
                                        }}
                                    >

                                        <strong>{method}</strong>

                                        <span>₹{finalAmount.toFixed(2)}</span>

                                        <ChevronRight size={19} />

                                    </button>

                                )
                            )}

                        </div>


                        <div className="logged-user">
                            <LockKeyhole size={18} />
                            100% Secured Payment
                        </div>

                    </div>

                )}

            </div>

        </div>

    );

}
