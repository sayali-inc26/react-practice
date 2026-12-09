import { useState } from "react";
import { Link } from "react-router-dom";
import cloudNineCare from "../../../assets/login/cloudnine-care.jpg";
import { useNavigate } from "react-router-dom";
import { loginWithStaffId } from "../../../services/staffAuthService";

import {
    HeartPulse,
    ShieldCheck,
    Eye,
    EyeOff,
    ArrowRight
} from "lucide-react";

import "./StaffLogin.css";

export default function StaffLogin() {

    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const navigate = useNavigate();

    const [staffId, setStaffId] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const result = await loginWithStaffId(staffId, password);

            if (result.role === "hospital" || result.role === "branch") {
                navigate("/hospitalDashboard", { replace: true });
            }

            else if (result.role === "doctor") {
                navigate("/doctorDashboard", { replace: true });
            }

        } catch (error) {

            setError(
                error.code === "auth/invalid-credential"
                    ? "Invalid Staff ID or Password."
                    : error.message
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="loginPage staffLoginPage">

            {/* Header */}

            <header className="loginHeader">

                <Link to="/" className="cloudnineLogo">

                    <div className="logoIcon">
                        <HeartPulse size={25} />
                    </div>

                    <div>
                        <h2>
                            cloud<span>nine</span>
                        </h2>

                        <p>
                            Here for you. So you can be there for them.
                        </p>
                    </div>

                </Link>

                <div className="secureCare">
                    <button
                        type="submit"
                        className="homePageButton"
                        onClick={()=>navigate("/home")}
                    >
                       Move To Home Page
                    </button>
                </div>

            </header>


            {/* Login Container */}

            <div className="loginContainer">

                {/* Left Section - Login Form */}

                <section className="loginRight">

                    <div className="loginFormContainer">

                        <div className="formHeading">

                            <span>CLOUDNINE STAFF PORTAL</span>

                            <h1>Welcome Back</h1>

                            <p>
                                Sign in to access your Cloudnine staff account.
                            </p>

                        </div>


                        <form onSubmit={handleLogin}>

                            {/* Staff ID */}

                            <div className="formGroup">

                                <label htmlFor="staffId">
                                    Staff ID
                                </label>

                                <input
                                    type="text"
                                    id="staffId"
                                    value={staffId}
                                    onChange={(e) => setStaffId(e.target.value)}
                                    placeholder="Enter your Staff ID"
                                    required
                                />

                            </div>


                            {/* Password */}

                            <div className="formGroup">

                                <label htmlFor="password">
                                    Password
                                </label>

                                <div className="passwordInput">

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="passwordToggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword
                                            ? <EyeOff size={19} />
                                            : <Eye size={19} />
                                        }
                                    </button>

                                </div>

                            </div>


                            {/* Remember and Forgot Password */}

                            <div className="loginOptions">

                                <label className="rememberMe">

                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) =>
                                            setRememberMe(e.target.checked)
                                        }
                                    />

                                    <span>Remember me</span>

                                </label>

                                <Link to="/forgot-password">
                                    Forgot password?
                                </Link>

                            </div>


                            {/* Sign In */}

                            <button
                                type="submit"
                                className="signInButton"
                                disabled={loading}
                            >
                                {loading ? "Signing In..." : "Sign In"}
                                {!loading && <ArrowRight size={18} />}
                            </button>
                            {error && (
                                <p className="loginError">
                                    {error}
                                </p>
                            )}

                        </form>


                        {/* Security Information */}

                        <div className="securityMessage">

                            <ShieldCheck size={15} />

                            <span>
                                Your information is protected and secure.
                            </span>

                        </div>

                    </div>

                </section>


                {/* Right Section - Image */}

                <section className="loginLeft">

                    <div className="loginLeftOverlay">

                        {/* <img src={cloudNineCare} alt="Healthcare" /> */}

                        <div className="loginLeftContent">

                            <span className="loginEyebrow">
                                THE CLOUDNINE WAY
                            </span>

                            <h1>
                                Together We
                                Make Healthcare
                                Better
                            </h1>

                            <p>
                                A secure workspace for doctors, hospitals
                                and healthcare staff to manage their services.
                            </p>

                            <div className="loginBottomText">
                                <span></span>
                                Care that keeps you close.
                            </div>

                        </div>

                    </div>

                </section>

            </div>

        </div>
    );
}