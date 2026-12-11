import "./Navbar.css";
import { useState, useEffect } from "react";
import logo from "../../assets/homePage/Aqualogica_LOGO.svg";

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

    const [category, setCategory] = useState("");
    const [isScrolled, setIsScrolled] = useState(false);
    const [showCart, setShowCart] = useState(false);
    const [showLogin, setShowLogin] = useState(false);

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
                </div>

                <label className="search">
                    <Search size={17} />
                    <input type="text" placeholder="Search for" />
                </label>

                <div className="profileAndCart">

                    <div className="navbutton profile" onClick={() => navigate("/userProfile")}>
                        <UserRound size={20} /> Profile

                    </div>

                    <LogIn size={18} onClick={() => setShowLogin(true)}/>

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