
import { useState, useEffect } from "react";
import "./UserLoginPopup.css";

export default function UserLoginPopup({ closePopup }) {

    const [step, setStep] = useState(1);

    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState("");
    const [offers, setOffers] = useState(false);

    const [timer, setTimer] = useState(30);

    // OTP timer
    useEffect(() => {

        if (step !== 2 || timer === 0) return;

        const interval = setInterval(() => {
            setTimer(prev => prev - 1);
        }, 1000);

        return () => clearInterval(interval);

    }, [step, timer]);

    // Submit mobile number
    const handleSubmit = () => {

        if (mobile.length !== 10) {
            alert("Please enter a valid 10 digit mobile number");
            return;
        }

        setStep(2);
        setTimer(30);
    };

    // Verify OTP
    const handleVerify = () => {

        if (otp.length !== 4) {
            alert("Please enter 4 digit OTP");
            return;
        }

        // Demo OTP: 1234
        if (otp !== "1234") {
            alert("Invalid OTP. For demo, enter 1234.");
            return;
        }

        setStep(3);
    };

    // Edit mobile number
    const handleEdit = () => {
        setStep(1);
        setOtp("");
    };

    // Resend OTP
    const handleResend = () => {
        setTimer(30);
        setOtp("");
    };

    return (

        <div className="login-popup-overlay" onClick={closePopup}>

            <div
                className="login-popup-box"
                onClick={(e) => e.stopPropagation()}
            >

                <button
                    className="login-close-btn"
                    onClick={closePopup}
                >
                    ×
                </button>

                {/* LEFT SECTION */}

                <div className="login-left">

                    <div className="login-brand">

                        <div className="brand-name">
                            Aqualogica
                            <span>A Honasa Consumer Brand</span>
                        </div>

                        <div className="powered-by">
                            <small>Powered by</small>
                            <strong>Kwik⚡Pass</strong>
                        </div>

                    </div>

                    <h2>
                        Welcome! Register to avail the best deals!
                    </h2>

                    <div className="benefits-container">

                        <div className="benefit-card">
                            <div className="benefit-star">🌟</div>
                            <h3>Zero Subscription Fees</h3>
                            <p>
                                Access KwikPass without any subscription charges
                            </p>
                        </div>

                        <div className="benefit-card">
                            <div className="benefit-star">🌟</div>
                            <h3>Lowest price guaranteed</h3>
                            <p>
                                Explore unbeatable prices and unmatchable value
                            </p>
                        </div>

                        <div className="benefit-card">
                            <div className="benefit-star">🌟</div>
                            <h3>100% secure & spam free</h3>
                            <p>
                                Guaranteed data protection & spam-free inbox
                            </p>
                        </div>

                    </div>

                </div>


                {/* RIGHT SECTION */}

                <div className="login-right">

                    {/* STEP 1 - MOBILE NUMBER */}

                    {step === 1 && (

                        <div className="login-content">

                            <h2>
                                Unlock<br />
                                Superior Discounts
                            </h2>

                            <div className="mobile-input">

                                <span>🇮🇳 +91</span>

                                <input
                                    type="tel"
                                    placeholder="Enter Mobile Number"
                                    maxLength="10"
                                    value={mobile}
                                    onChange={(e) =>
                                        setMobile(e.target.value.replace(/\D/g, ""))
                                    }
                                />

                            </div>

                            <label className="offer-checkbox">

                                <input
                                    type="checkbox"
                                    checked={offers}
                                    onChange={(e) => setOffers(e.target.checked)}
                                />

                                Notify me for any updates & offers

                            </label>

                            <button
                                className="login-submit-btn"
                                onClick={handleSubmit}
                            >
                                Submit
                            </button>

                            <p className="terms-text">
                                I accept that I have read & understood
                                KwikPass's <u>Privacy Policy</u> and
                                <u> T&Cs</u>.
                            </p>

                            <a className="trouble-link">
                                Trouble logging in?
                            </a>

                        </div>

                    )}


                    {/* STEP 2 - OTP VERIFICATION */}

                    {step === 2 && (

                        <div className="login-content">

                            <h2>OTP Verification</h2>

                            <p className="otp-description">
                                We have sent verification code to
                                <br />

                                <strong>+91 {mobile}</strong>

                                <button
                                    className="edit-btn"
                                    onClick={handleEdit}
                                >
                                    Edit
                                </button>

                            </p>

                            <div className="otp-input-container">

                                {[0, 1, 2, 3].map((item) => (

                                    <input
                                        key={item}
                                        id={`otp-${item}`}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength="1"
                                        value={otp[item] || ""}
                                        onChange={(e) => {

                                            const value = e.target.value.replace(/\D/g, "");

                                            const newOtp = otp.split("");
                                            newOtp[item] = value;

                                            setOtp(newOtp.join("").slice(0, 4));

                                            if (value && item < 3) {
                                                document.getElementById(`otp-${item + 1}`).focus();
                                            }

                                        }}
                                        onKeyDown={(e) => {

                                            if (e.key === "Backspace" && !otp[item] && item > 0) {
                                                document.getElementById(`otp-${item - 1}`).focus();
                                            }

                                        }}
                                    />

                                ))}

                            </div>

                            <div className="resend-otp">

                                <span>◷</span>

                                {timer > 0
                                    ? `Resend OTP in ${timer} Sec`
                                    : (
                                        <button onClick={handleResend}>
                                            Resend OTP
                                        </button>
                                    )
                                }

                            </div>

                            <button
                                className="login-submit-btn verify-btn"
                                onClick={handleVerify}
                                disabled={otp.length !== 4}
                            >
                                Verify
                            </button>

                            <a className="trouble-link">
                                Trouble logging in?
                            </a>

                        </div>

                    )}


                    {/* STEP 3 - SUCCESS */}

                    {step === 3 && (

                        <div className="login-content success-content">

                            <div className="success-icon">✓</div>

                            <h2>
                                Congratulations!
                                <br />
                                KwikPass successfully
                                activated!
                            </h2>

                            <p className="success-message">
                                ✓ Availing the best deals
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}
