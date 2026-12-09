
// import { useState } from "react";
// import { Link } from "react-router-dom";
// import cloudNineCare from "../../../assets/login/cloudnine-care.jpg"

// import {
//     HeartPulse,
//     ShieldCheck,
//     Eye,
//     EyeOff,
//     ArrowRight,
//     KeyRound
// } from "lucide-react";

// import "./Login.css";

// export default function Login() {

//     const [showPassword, setShowPassword] = useState(false);
//     const [rememberMe, setRememberMe] = useState(false);

//     const handleLogin = (e) => {
//         e.preventDefault();

//         // Firebase authentication will be connected here.
//         console.log("Login submitted");
//         console.log("Remember Me:", rememberMe);
//     };

//     return (

//         <div className="loginPage">

//             {/* Header */}

//             <header className="loginHeader">

//                 <Link to="/" className="cloudnineLogo">

//                     <div className="logoIcon">
//                         <HeartPulse size={25} />
//                     </div>

//                     <div>
//                         <h2>
//                             cloud<span>nine</span>
//                         </h2>

//                         <p>
//                             Here for you. So you can be there for them.
//                         </p>
//                     </div>

//                 </Link>

//                 <div className="secureCare">
//                     <ShieldCheck size={18} />
//                     <span>Private, secure care</span>
//                 </div>

//             </header>


//             {/* Login Container */}

//             <div className="loginContainer">

//                 {/* Left Section */}

//                 <section className="loginLeft">

//                     <div className="loginLeftOverlay">

//                         {/* <img src={cloudNineCare} alt="Healthcare" /> */}

//                         <div className="loginLeftContent">

//                             <span className="loginEyebrow">
//                                 THE CLOUDNINE WAY
//                             </span>

//                             <h1>
//                                 Your Healthcare
//                                 Journey Starts
//                                 Here
//                             </h1>

//                             <p>
//                                 One secure place to manage healthcare,
//                                 appointments and medical services.
//                             </p>

//                             <div className="loginBottomText">
//                                 <span></span>
//                                 Care that keeps you close.
//                             </div>

//                         </div>

//                     </div>

//                 </section>


//                 {/* Right Section */}

//                 <section className="loginRight">

//                     <div className="loginFormContainer">

//                         <div className="formHeading">

//                             <span>CLOUDNINE HEALTHCARE</span>

//                             <h1>Welcome Back</h1>

//                             <p>
//                                 Sign in to your Cloudnine account.
//                             </p>

//                         </div>


//                         <form onSubmit={handleLogin}>

//                             {/* Email */}

//                             <div className="formGroup">

//                                 <label htmlFor="email">
//                                     Email Address / Username
//                                 </label>

//                                 <input
//                                     type="text"
//                                     id="email"
//                                     placeholder="Enter your email or username"
//                                     required
//                                 />

//                             </div>


//                             {/* Password */}

//                             <div className="formGroup">

//                                 <label htmlFor="password">
//                                     Password
//                                 </label>

//                                 <div className="passwordInput">

//                                     <input
//                                         type={showPassword ? "text" : "password"}
//                                         id="password"
//                                         placeholder="Enter your password"
//                                         required
//                                     />

//                                     <button
//                                         type="button"
//                                         className="passwordToggle"
//                                         onClick={() => setShowPassword(!showPassword)}
//                                     >
//                                         {showPassword
//                                             ? <EyeOff size={19} />
//                                             : <Eye size={19} />
//                                         }
//                                     </button>

//                                 </div>

//                             </div>


//                             {/* Remember and Forgot Password */}

//                             <div className="loginOptions">

//                                 <label className="rememberMe">

//                                     <input
//                                         type="checkbox"
//                                         checked={rememberMe}
//                                         onChange={(e) =>
//                                             setRememberMe(e.target.checked)
//                                         }
//                                     />

//                                     <span>Remember me</span>

//                                 </label>

//                                 <Link to="/hospitalDashboard">
//                                     Forgot password?
//                                 </Link>

//                             </div>


//                             {/* Sign In */}

//                             <Link
//                                 to="/doctorDashboard"
//                             >
//                                 <button
//                                     type="submit"
//                                     className="signInButton"
//                                 >
//                                     Sign In
//                                     <ArrowRight size={18} />
//                                 </button>
//                             </Link>

//                         </form>


//                         {/* Divider */}

//                         <div className="loginDivider">
//                             <span></span>
//                             <p>OR</p>
//                             <span></span>
//                         </div>


//                         {/* OTP Login */}

//                         <Link
//                             to="/stafflogin"
//                             className="otpButton"
//                         >
//                             <KeyRound size={17} />
//                             Hospital / Staff Login
//                         </Link>


//                         {/* Security Information */}

//                         <div className="securityMessage">

//                             <ShieldCheck size={15} />

//                             <span>
//                                 Your information is protected and secure.
//                             </span>

//                         </div>


//                         {/* Signup */}

//                         <div className="signupRedirect">

//                             <p>
//                                 New to Cloudnine?

//                                 <Link to="/signup">
//                                     Create a Patient Account
//                                 </Link>

//                             </p>

//                         </div>

//                     </div>

//                 </section>

//             </div>

//         </div>
//     );
// }
