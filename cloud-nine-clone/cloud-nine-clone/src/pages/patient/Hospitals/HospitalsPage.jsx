
import { useState } from "react";

import "./HospitalsPage.css";

import HomePageTopbar from "../../../utils/topbar/HomePageTopbar";
import HomePageNavbar from "../HomePage/components/homepageNavbar/HomePageNavbar";
import Footer from "../../../utils/footer/Footer";

import babyImage from "../../../assets/homePage/babyImage.png";

import HospitalCard from "./components/HospitalCard/HospitalCard";
import hospitalData from "./hospitalData";

export default function HospitalsPage() {

    const [search, setSearch] = useState("");
    const [city, setCity] = useState("");
    const [type, setType] = useState("");

    const cities = [...new Set(hospitalData.map((hospital) => hospital.city))];

    const filteredHospitals = hospitalData.filter((hospital) => {

        const searchMatch =
            hospital.name.toLowerCase().includes(search.toLowerCase()) ||
            hospital.location.toLowerCase().includes(search.toLowerCase()) ||
            hospital.city.toLowerCase().includes(search.toLowerCase());

        const cityMatch = city === "" || hospital.city === city;

        const typeMatch = type === "" || hospital.type === type;

        return searchMatch && cityMatch && typeMatch;

    });

    const resetFilters = () => {
        setSearch("");
        setCity("");
        setType("");
    };

    return (

        <div className="hospitalsPage">

            <HomePageTopbar />
            <HomePageNavbar />

            {/* Banner */}

            <div className="hospitalsBanner">

                <img src={babyImage} alt="Mother and baby" />

                <h1>Cloudnine Centers</h1>

            </div>

            {/* Main Section */}

            <div className="hospitalsMain">

                {/* Hospital Count */}

                <div className="hospitalCount">

                    <p>
                        Showing <span>{filteredHospitals.length}</span> out of{" "}
                        {hospitalData.length} Centers.
                    </p>

                    <button onClick={resetFilters}>
                        Reset All
                    </button>

                </div>

                {/* Filters */}

                <div className="hospitalFilters">

                    <input
                        type="text"
                        placeholder="Search here..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    >
                        <option value="">City</option>

                        {cities.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}

                    </select>

                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                    >
                        <option value="">Hospital Type</option>
                        <option value="Maternity">Maternity</option>
                        <option value="Multispeciality">Multispeciality</option>
                    </select>

                </div>

                {/* Selected Filters */}

                <div className="filteringBy">

                    <span>Filtering by:</span>

                    {search && <span className="filterTag">{search}</span>}
                    {city && <span className="filterTag">{city}</span>}
                    {type && <span className="filterTag">{type}</span>}

                </div>

                {/* Hospital Cards */}

                <div className="hospitalGrid">

                    {filteredHospitals.length > 0 ? (

                        filteredHospitals.map((hospital) => (

                            <HospitalCard
                                key={hospital.id}
                                hospital={hospital}
                            />

                        ))

                    ) : (

                        <div className="noHospitals">
                            <h3>No hospitals found</h3>
                            <p>Try changing your search or filters.</p>
                        </div>

                    )}

                </div>

            </div>

            <Footer />

        </div>

    );

}
