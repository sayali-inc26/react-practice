
import { useEffect, useState } from "react";

import "./HospitalsPage.css";

import HomePageTopbar from "../../../utils/topbar/HomePageTopbar";
import HomePageNavbar from "../HomePage/components/homepageNavbar/HomePageNavbar";
import Footer from "../../../utils/footer/Footer";

import babyImage from "../../../assets/homePage/babyImage.png";

import HospitalCard from "./components/HospitalCard/HospitalCard";

import { listenBranches } from "../../../services/branchService";

export default function HospitalsPage() {

    const [branches, setBranches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [city, setCity] = useState("");

    // Fetch all branches from Firestore
    useEffect(() => {

        const unsubscribe = listenBranches(
            (data) => {
                setBranches(data);
                setLoading(false);
            },
            (error) => {
                console.error("Error fetching branches:", error);
                setError("Unable to load branches.");
                setLoading(false);
            }
        );

        return () => unsubscribe();

    }, []);

    // Get unique cities
    const cities = [
        ...new Set(
            branches
                .map((branch) => branch.city)
                .filter(Boolean)
        )
    ];

    // Search and filter branches
    const filteredBranches = branches.filter((branch) => {

        const searchText = search.toLowerCase();

        const searchMatch =
            (branch.name || "").toLowerCase().includes(searchText) ||
            (branch.hospitalName || "").toLowerCase().includes(searchText) ||
            (branch.address || "").toLowerCase().includes(searchText) ||
            (branch.city || "").toLowerCase().includes(searchText);

        const cityMatch =
            city === "" || branch.city === city;

        return searchMatch && cityMatch;

    });

    const resetFilters = () => {
        setSearch("");
        setCity("");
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

                {/* Branch Count */}
                <div className="hospitalCount">

                    <p>
                        Showing <span>{filteredBranches.length}</span> out of{" "}
                        {branches.length} Centers.
                    </p>

                    <button onClick={resetFilters}>
                        Reset All
                    </button>

                </div>

                {/* Filters */}
                <div className="hospitalFilters">

                    <input
                        type="text"
                        placeholder="Search branches..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    >
                        <option value="">All Cities</option>

                        {cities.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}

                    </select>

                </div>

                {/* Selected Filters */}
                <div className="filteringBy">

                    <span>Filtering by:</span>

                    {search && (
                        <span className="filterTag">{search}</span>
                    )}

                    {city && (
                        <span className="filterTag">{city}</span>
                    )}

                </div>

                {/* Branch Cards */}
                <div className="hospitalGrid">

                    {loading ? (

                        <p>Loading branches...</p>

                    ) : error ? (

                        <p>{error}</p>

                    ) : filteredBranches.length > 0 ? (

                        filteredBranches.map((branch) => (

                            <HospitalCard
                                key={branch.id}
                                hospital={branch}
                            />

                        ))

                    ) : (

                        <div className="noHospitals">
                            <h3>No branches found</h3>
                            <p>Try changing your search or city filter.</p>
                        </div>

                    )}

                </div>

            </div>

            <Footer />

        </div>

    );
}
