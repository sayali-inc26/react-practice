
export default function PhoneVerification({
    phoneNumber,
    setPhoneNumber,
    otp,
    setOtp,
    otpSent,
    otpError,
    sendingOtp,
    verifyingOtp,
    onSendOtp,
    onVerifyOtp,
    onChangeNumber
}) {
    return (
        <section className="phoneVerificationSection">

            <div className="phoneVerificationCard">

                <h1>
                    Book An Appointment Today For A
                    Cloudnine Experience!
                </h1>

                <div className="phoneVerificationContent">

                    <h2>Hello</h2>

                    <p>Please enter your mobile number</p>

                    <div className="phoneInputRow">

                        <div className="phoneIcon">
                            <i className="fa-solid fa-mobile-screen"></i>
                        </div>

                        <div className="countryCode">+91</div>

                        <input
                            type="tel"
                            placeholder="Enter mobile number"
                            value={phoneNumber}
                            maxLength={10}
                            disabled={otpSent}
                            onChange={(e) =>
                                setPhoneNumber(
                                    e.target.value.replace(/\D/g, "")
                                )
                            }
                        />

                        {!otpSent && (
                            <button
                                type="button"
                                className="sendOtpBtn"
                                onClick={onSendOtp}
                                disabled={sendingOtp}
                            >
                                {sendingOtp ? "..." : "→"}
                            </button>
                        )}

                    </div>

                    {otpSent && (
                        <div className="otpSection">

                            <p>
                                OTP sent to +91 {phoneNumber}
                            </p>

                            <div className="otpInputRow">

                                <input
                                    type="text"
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    maxLength={6}
                                    inputMode="numeric"
                                    onChange={(e) =>
                                        setOtp(
                                            e.target.value.replace(/\D/g, "")
                                        )
                                    }
                                />

                                <button
                                    type="button"
                                    className="sendOtpBtn"
                                    onClick={onVerifyOtp}
                                    disabled={verifyingOtp}
                                >
                                    {verifyingOtp ? "..." : "→"}
                                </button>

                            </div>

                            <button
                                type="button"
                                className="changeNumberBtn"
                                onClick={onChangeNumber}
                            >
                                Change mobile number
                            </button>

                        </div>
                    )}

                    {otpError && (
                        <p className="otpError">{otpError}</p>
                    )}

                    <p className="otpInfo">
                        OTP for verification will be sent to this
                        number via SMS.
                    </p>

                    <p className="privacyText">
                        By signing up, I agree to the
                        {" "}
                        <a href="/privacy-policy">Privacy Policy</a>
                        {" "}and{" "}
                        <a href="/terms">Terms and Conditions</a>
                        {" "}of Cloudnine.
                    </p>

                    {/* Firebase reCAPTCHA container */}
                    <div id="recaptcha-container"></div>

                </div>

            </div>

        </section>
    );
}
