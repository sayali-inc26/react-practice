import "./Navbar.css";
import { useState, useEffect } from "react";
import logo from "../../assets/homePage/Aqualogica_LOGO.svg";

import { useDispatch } from "react-redux";

import { setCategory } from "../../redux/categorySlice";
// import { useState } from "react";
import { ChevronDown } from "lucide-react";

import {
    UserRound,
    ShoppingCart,
    Search,
    LogIn
} from "lucide-react";

import UserCartSidebar from "../../pages/user/UserCartSidebar/UserCartSidebar";
import UserLoginSection from "../../pages/user/UserLoginPopup/UserLoginPopup";

import { useNavigate } from "react-router-dom";

export default function Navbar() {

    // const [category, setCategory] = useState("");
    const [isScrolled, setIsScrolled] = useState(false);
    const [showCart, setShowCart] = useState(false);
    const [showLogin, setShowLogin] = useState(false);

    const [openMenu, setOpenMenu] = useState("");

    const ranges = [
        "Glow+",
        "Refresh+",
        "Radiance+",
        "Detan+",
        "Illuminate+",
        "Barrier+",
        "Bright+",
        "Hydrate+"
    ];

    const routines = [
        "Morning Routine",
        "Night Routine",
        "Daily Routine"
    ];

    const concerns = [
        "Acne",
        "Dry Skin",
        "Oily Skin",
        "Pigmentation"
    ];

    const dispatch = useDispatch();

    const handleCategoryClick = (category) => {

        // Store selected category in Redux
        dispatch(setCategory(category));

        // Navigate to category page
        navigate("/product-category");

        // Close dropdown
        setOpenMenu("");
 
    };

    const handleMenu = (menu) => {
        setOpenMenu(openMenu === menu ? "" : menu);
    };

    const navigate = useNavigate();

    useEffect(() => {

        const handleScroll = () => {
            setIsScrolled(window.scrollY >= 40);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, []);

    return (
        <>
            <main className={`homePageNavbar ${isScrolled ? "navbar-scrolled" : ""}`}>

                <img
                    src={logo}
                    onClick={() => navigate("/userHome")}
                    alt="Aqualogica"
                />

                <div className="navbarItems">

                    {/* RANGE */}

                    <div className="nav-dropdown">

                        <button
                            className="nav-dropdown-btn"
                            onClick={() => handleMenu("range")}
                        >
                            Range
                            <ChevronDown size={17} />
                        </button>

                        {openMenu === "range" && (

                            <div className="dropdown-menu">

                                {ranges.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => handleCategoryClick(item)}
                                    >
                                        {item}
                                    </button>
                                ))}

                            </div>

                        )}

                    </div>




                    <div className="nav-dropdown">

                        <button
                            className="nav-dropdown-btn"
                            onClick={() => handleMenu("routine")}
                        >
                            Routine
                            <ChevronDown size={17} />
                        </button>

                        {openMenu === "routine" && (

                            <div className="dropdown-menu">

                                {routines.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => handleCategoryClick(item)}
                                    >
                                        {item}
                                    </button>
                                ))}

                            </div>

                        )}

                    </div>


                    {/* SKIN CONCERN */}

                    <div className="nav-dropdown">

                        <button
                            className="nav-dropdown-btn"
                            onClick={() => handleMenu("concern")}
                        >
                            Skin Concern
                            <ChevronDown size={17} />
                        </button>

                        {openMenu === "concern" && (

                            <div className="dropdown-menu">

                                {concerns.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() =>handleCategoryClick(item)}
                                    >
                                        {item}
                                    </button>
                                ))}

                            </div>

                        )}

                    </div>


                    <button>Our Story</button>
                    <button>Track Order</button>
                    <button>Need Help?</button>

                </div>

                {/* <div className="navbarItems">
                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="">Range</option>
                        <option value="about">Glow +</option>
                        <option value="story">Refresh +</option>
                        <option value="vTour">Radiance +</option>
                        <option value="investors">Illuminate +</option>
                        <option value="detan">Detan +</option>
                    </select>

                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="">Routine</option>
                        <option value="about">About Us</option>
                        <option value="story">Story</option>
                    </select>

                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="">Skin Concern</option>
                        <option value="about">About Us</option>
                        <option value="story">Story</option>
                    </select>

                    <button>Our Story</button>
                    <button>Track Order</button>
                    <button>Need Help?</button>
                </div> */}

                <label className="search">
                    <Search size={17} />
                    <input type="text" placeholder="Search for" />
                </label>

                <div className="profileAndCart">

                    <div className="navbutton profile" onClick={() => navigate("/userProfile")}>
                        <UserRound size={20} /> Profile

                    </div>

                    <LogIn size={18} onClick={() => setShowLogin(true)} />

                    <div className="navbutton cart" onClick={() => setShowCart(true)}>
                        <ShoppingCart size={20} /> Cart
                    </div>

                </div>

            </main>

            {/* Cart Sidebar */}
            {showCart && (
                <UserCartSidebar
                    closeCart={() => setShowCart(false)}
                />
            )}

            {showLogin && (
                <UserLoginSection
                    closePopup={() => setShowLogin(false)}
                />
            )}
        </>
    );
}