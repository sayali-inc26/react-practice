
import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import "./DoctorPage.css";

import HomePageTopbar from "../../../utils/topbar/HomePageTopbar";
import HomePageNavbar from "../HomePage/components/homepageNavbar/HomePageNavbar";
import Footer from "../../../utils/footer/Footer";

import DoctorCard from "../HomePage/components/doctorCard/DoctorCard";
import { listenDoctors } from "../../../services/doctorService";

import babyImage from "../../../assets/homePage/babyImage.png";

export default function DoctorsPage() {

    const [doctorData, setDoctorData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [city, setCity] = useState("");
    const [location, setLocation] = useState("");
    const [speciality, setSpeciality] = useState("");
    const [gender, setGender] = useState("");

    // Load doctors from all branches
    useEffect(() => {

        const unsubscribe = listenDoctors(
            (doctors) => {
                setDoctorData(doctors);
                setLoading(false);
            },
            (error) => {
                setError("Unable to load doctors.");
                setLoading(false);
                console.error(error);
            }
        );

        return () => unsubscribe();

    }, []);

    // Get cities from Firestore doctors
    const cities = [
        ...new Set(
            doctorData
                .map((doctor) => doctor.city)
                .filter(Boolean)
        )
    ];

    // Get specialities from Firestore doctors
    const specialities = [
        ...new Set(
            doctorData
                .map((doctor) => doctor.specialty || doctor.speciality)
                .filter(Boolean)
        )
    ];

    // Get locations based on selected city
    const locations = [
        ...new Set(
            doctorData
                .filter((doctor) => !city || doctor.city === city)
                .map((doctor) => doctor.location || doctor.branchName)
                .filter(Boolean)
        )
    ];

    // Filter doctors
    const filteredDoctors = doctorData.filter((doctor) => {

        const doctorName = doctor.name || "";
        const doctorSpeciality = doctor.specialty || doctor.speciality || "";
        const doctorCity = doctor.city || "";
        const doctorLocation = doctor.location || doctor.branchName || "";

        const searchMatch =
            doctorName.toLowerCase().includes(search.toLowerCase()) ||
            doctorSpeciality.toLowerCase().includes(search.toLowerCase());

        const cityMatch =
            city === "" || doctorCity === city;

        const locationMatch =
            location === "" || doctorLocation === location;

        const specialityMatch =
            speciality === "" || doctorSpeciality === speciality;

        const genderMatch =
            gender === "" || doctor.gender === gender;

        return (
            searchMatch &&
            cityMatch &&
            locationMatch &&
            specialityMatch &&
            genderMatch
        );

    });

    // Reset all filters
    const resetAll = () => {
        setSearch("");
        setCity("");
        setLocation("");
        setSpeciality("");
        setGender("");
    };

    const resetCity = () => {
        setCity("");
        setLocation("");
    };

    const resetLocation = () => setLocation("");
    const resetSpeciality = () => setSpeciality("");
    const resetGender = () => setGender("");

    return (

        <div className="doctorsPage">

            <HomePageTopbar />
            <HomePageNavbar />

            <div className="doctorsBanner">

                <img src={babyImage} alt="Mother and baby" />

                <h1>Cloudnine Doctors</h1>

            </div>

            <div className="doctorsMain">

                <aside className="doctorFilters">

                    <div className="filterHeader">

                        <p>
                            Showing <span>{filteredDoctors.length}</span> doctors
                            of {doctorData.length} doctors.
                        </p>

                        <button onClick={resetAll}>
                            Reset All
                        </button>

                    </div>

                    <div className="doctorSearch">

                        <Search size={25} />

                        <input
                            type="text"
                            placeholder="Search here..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    {/* City Filter */}
                    <div className="filterGroup">

                        <div className="filterTitle">
                            <h3>City</h3>
                            <button onClick={resetCity}>Reset</button>
                        </div>

                        {cities.map((item) => (

                            <label className="filterOption" key={item}>

                                <input
                                    type="radio"
                                    name="city"
                                    checked={city === item}
                                    onChange={() => {
                                        setCity(item);
                                        setLocation("");
                                    }}
                                />

                                {item}

                            </label>

                        ))}

                    </div>

                    {/* Location / Branch Filter */}
                    <div className="filterGroup">

                        <div className="filterTitle">
                            <h3>Location</h3>
                            <button onClick={resetLocation}>Reset</button>
                        </div>

                        {!city ? (

                            <p className="filterHint">
                                Select any city to see its locations!
                            </p>

                        ) : locations.length === 0 ? (

                            <p className="filterHint">
                                No locations available.
                            </p>

                        ) : (

                            locations.map((item) => (

                                <label className="filterOption" key={item}>

                                    <input
                                        type="radio"
                                        name="location"
                                        checked={location === item}
                                        onChange={() => setLocation(item)}
                                    />

                                    {item}

                                </label>

                            ))

                        )}

                    </div>

                    {/* Speciality Filter */}
                    <div className="filterGroup">

                        <div className="filterTitle">
                            <h3>Speciality</h3>
                            <button onClick={resetSpeciality}>Reset</button>
                        </div>

                        {specialities.map((item) => (

                            <label className="filterOption" key={item}>

                                <input
                                    type="radio"
                                    name="speciality"
                                    checked={speciality === item}
                                    onChange={() => setSpeciality(item)}
                                />

                                {item}

                            </label>

                        ))}

                    </div>

                    {/* Gender Filter */}
                    <div className="filterGroup">

                        <div className="filterTitle">
                            <h3>Gender</h3>
                            <button onClick={resetGender}>Reset</button>
                        </div>

                        <div className="genderOptions">

                            <label className="filterOption">
                                <input
                                    type="radio"
                                    name="gender"
                                    checked={gender === "Female"}
                                    onChange={() => setGender("Female")}
                                />
                                Female
                            </label>

                            <label className="filterOption">
                                <input
                                    type="radio"
                                    name="gender"
                                    checked={gender === "Male"}
                                    onChange={() => setGender("Male")}
                                />
                                Male
                            </label>

                        </div>

                    </div>

                </aside>

                {/* Doctor List */}
                <div className="doctorsListSection">

                    <div className="activeFilters">

                        <span>Filtering by:</span>

                        {city && <span>{city}</span>}
                        {location && <span>{location}</span>}
                        {speciality && <span>{speciality}</span>}
                        {gender && <span>{gender}</span>}

                    </div>

                    <div className="doctorsList">

                        {loading ? (

                            <p>Loading doctors...</p>

                        ) : error ? (

                            <p>{error}</p>

                        ) : filteredDoctors.length > 0 ? (

                            filteredDoctors.map((doctor) => (

                                <DoctorCard
                                    key={doctor.id}
                                    doctor={doctor}
                                />

                            ))

                        ) : (

                            <div className="noDoctors">

                                <h3>No doctors found!</h3>

                                <p>
                                    Try changing your search or filters.
                                </p>

                                <button onClick={resetAll}>
                                    Reset Filters
                                </button>

                            </div>

                        )}

                    </div>

                </div>

            </div>

            <Footer />

        </div>

    );
}
