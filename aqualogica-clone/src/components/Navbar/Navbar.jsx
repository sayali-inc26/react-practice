
import "./Navbar.css"
import { useState } from "react";
import logo from "../../assets/homePage/Aqualogica_LOGO.svg"

import {
    UserRound,
    ShoppingCart,
    Search

} from "lucide-react";

import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const [category, setCategory] = useState("");
    const navigate = useNavigate();

    return (

        <>
            <main className="homePageNavbar">

                <img src={logo} onClick={()=>navigate("/userHome")} alt="" />

                <div className="navbarItems">
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">Range</option>
                        <option value="about">Glow +</option>
                        <option value="story">Referesh +</option>
                        <option value="vTour">Radience +</option>
                        <option value="investors">Illuminate +</option>
                        <option value="investors">Detan +</option>
                    </select>

                    <select name="" id=""
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">Routine</option>
                        <option value="about">About Us</option>
                        <option value="story">Story</option>
                        <option value="vTour">Tour</option>
                        <option value="investors">Investors</option>
                    </select>
                    <select name="" id=""
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">Skin Concern</option>
                        <option value="about">About Us</option>
                        <option value="story">Story</option>
                        <option value="vTour">Tour</option>
                        <option value="investors">Investors</option>
                    </select>
                    
                    <button>Our Story</button>
                    <button>Track Order</button>
                    <button>Need Help?</button>

                </div>

                <label className="search">
                    <Search size={17}/>
                    <input  type="text" placeholder="Search for"/>
                </label>

                <div className="profileAndCart">
                    <UserRound size={20}/>Profile
                    <ShoppingCart size={20}/>Cart
                </div>
            </main>
        </>
    )
}