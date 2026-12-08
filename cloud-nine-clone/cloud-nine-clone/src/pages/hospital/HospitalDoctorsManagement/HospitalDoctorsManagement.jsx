
import { useEffect, useMemo, useState } from "react";

import {
    Stethoscope,
    UserRoundCheck,
    Clock3,
    UserRoundX,
    Plus
} from "lucide-react";

import StatCard from "../HospitalDashboardHome/components/StatCard/StatCard";

import { listenDoctorsByHospital } from "../../../services/doctorService";

import { ActionButton } from "../../../pages/admin/components/Common/Common";
import DoctorFilters from "./components/DoctorFilters/DoctorFilters";
import DoctorTable from "../../../components/common/DoctorTable/DoctorTable";
import DoctorPagination from "./components/DoctorPagination/DoctorPagination";

import "./HospitalDoctorsManagement.css";

export default function HospitalDoctorsManagement({
    hospitalId,
    onNavigate
}) {
    const [doctorsData, setDoctorsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [branch, setBranch] = useState("All branches");
    const [specialty, setSpecialty] = useState("All specialties");
    const [availability, setAvailability] = useState("Any availability");
    const [status, setStatus] = useState("All statuses");
    const [page, setPage] = useState(1);

    const itemsPerPage = 10;

    // Fetch doctors belonging to the logged-in hospital
    useEffect(() => {
        if (!hospitalId) {
            setDoctorsData([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        setError("");

        const unsubscribe = listenDoctorsByHospital(
            hospitalId,
            (data) => {
                setDoctorsData(data);
                setLoading(false);
            },
            (error) => {
                console.error("Error loading hospital doctors:", error);
                setError("Unable to load doctors.");
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, [hospitalId]);

    // Convert Firestore fields into the fields used by the table and filters
    const doctors = useMemo(() => {
        return doctorsData.map((doctor) => ({
            ...doctor,
            branch: doctor.branchName || doctor.branch || "",
            availability: doctor.availability || "Not specified",
            status: doctor.status || "Pending"
        }));
    }, [doctorsData]);

    // Search and filters
    const filteredDoctors = useMemo(() => {
        return doctors.filter((doctor) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                (doctor.name || "").toLowerCase().includes(searchText) ||
                (doctor.email || "").toLowerCase().includes(searchText) ||
                (doctor.specialty || "").toLowerCase().includes(searchText);

            const matchesBranch =
                branch === "All branches" || doctor.branch === branch;

            const matchesSpecialty =
                specialty === "All specialties" ||
                doctor.specialty === specialty;

            const matchesAvailability =
                availability === "Any availability" ||
                doctor.availability === availability;

            const matchesStatus =
                status === "All statuses" || doctor.status === status;

            return (
                matchesSearch &&
                matchesBranch &&
                matchesSpecialty &&
                matchesAvailability &&
                matchesStatus
            );
        });
    }, [doctors, search, branch, specialty, availability, status]);

    // Pagination
    const totalPages = Math.ceil(filteredDoctors.length / itemsPerPage);

    const startIndex = (page - 1) * itemsPerPage;

    const currentDoctors = filteredDoctors.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    // Doctor statistics
    const totalDoctors = doctors.length;

    const activeDoctors = doctors.filter(
        (doctor) => doctor.status === "Active"
    ).length;

    const pendingDoctors = doctors.filter(
        (doctor) => doctor.status === "Pending"
    ).length;

    const inactiveDoctors = doctors.filter(
        (doctor) => doctor.status === "Inactive"
    ).length;

    function handleFilterChange(setter, value) {
        setter(value);
        setPage(1);
    }

    if (loading) {
        return <p>Loading doctors...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="doctor-management">

            <div className="doctor-page-heading">
                <div>
                    <h2>Doctor Management</h2>
                    <p>Manage doctors across your hospital branches.</p>
                </div>

                <button
                    type="button"
                    className="add-doctor-btn"
                    onClick={() => onNavigate("Add Doctor")}
                >
                    <Plus size={18} />
                    Add New Doctor
                </button>
            </div>

            <div className="doctor-stats">

                <StatCard
                    icon={Stethoscope}
                    value={totalDoctors}
                    label="Total Doctors"
                    color="purple"
                />

                <StatCard
                    icon={UserRoundCheck}
                    value={activeDoctors}
                    label="Active Doctors"
                    color="green"
                />

                <StatCard
                    icon={Clock3}
                    value={pendingDoctors}
                    label="Pending Doctors"
                    color="orange"
                />

                <StatCard
                    icon={UserRoundX}
                    value={inactiveDoctors}
                    label="Inactive Doctors"
                    color="pink"
                />

            </div>

            <DoctorFilters
                search={search}
                setSearch={(value) => handleFilterChange(setSearch, value)}
                branch={branch}
                setBranch={(value) => handleFilterChange(setBranch, value)}
                specialty={specialty}
                setSpecialty={(value) => handleFilterChange(setSpecialty, value)}
                availability={availability}
                setAvailability={(value) =>
                    handleFilterChange(setAvailability, value)
                }
                status={status}
                setStatus={(value) => handleFilterChange(setStatus, value)}
            />

            <p className="doctor-results">
                Showing {filteredDoctors.length} of {totalDoctors} doctors.
            </p>

            {filteredDoctors.length === 0 ? (
                <p>No doctors found.</p>
            ) : (
                <>
                    <DoctorTable doctors={currentDoctors} />

                    <DoctorPagination
                        page={page}
                        totalPages={totalPages}
                        totalItems={filteredDoctors.length}
                        itemsPerPage={itemsPerPage}
                        onPageChange={setPage}
                    />
                </>
            )}

        </div>
    );
}
