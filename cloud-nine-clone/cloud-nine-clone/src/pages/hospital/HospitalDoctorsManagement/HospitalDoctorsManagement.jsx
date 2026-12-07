
import { useMemo, useState } from "react";
import {
    Stethoscope,
    UserRoundCheck,
    Clock3,
    UserRoundX, Plus
} from "lucide-react";

import StatCard from "../HospitalDashboardHome/components/StatCard/StatCard";

import {
    ActionButton
} from "../../../pages/admin/components/Common/Common";
import DoctorFilters from "./components/DoctorFilters/DoctorFilters";
import DoctorTable from "../../../components/common/DoctorTable/DoctorTable";
import DoctorPagination from "./components/DoctorPagination/DoctorPagination";

import "./HospitalDoctorsManagement.css";

const doctorsData = [
    {
        id: 1,
        name: "Dr. Ananya Sharma",
        email: "ananya.sharma@cloudnine.example",
        specialty: "Obstetrics & Gynaecology",
        qualification: "MBBS, MS (OBG)",
        experience: 12,
        branch: "Baner",
        fee: 900,
        availability: "Available",
        status: "Active"
    },
    {
        id: 2,
        name: "Dr. Priya Deshmukh",
        email: "priya.deshmukh@cloudnine.example",
        specialty: "Paediatrics",
        qualification: "MBBS, MD (Paediatrics)",
        experience: 9,
        branch: "Baner",
        fee: 700,
        availability: "In Consultation",
        status: "Active"
    },
    {
        id: 3,
        name: "Dr. Sameer Joshi",
        email: "sameer.joshi@cloudnine.example",
        specialty: "Neonatology",
        qualification: "MBBS, MD, DM (Neonatology)",
        experience: 14,
        branch: "Baner",
        fee: 1100,
        availability: "Available",
        status: "Active"
    },
    {
        id: 4,
        name: "Dr. Kavita Rao",
        email: "kavita.rao@cloudnine.example",
        specialty: "Fetal Medicine",
        qualification: "MBBS, MS, FRCOG",
        experience: 11,
        branch: "Baner",
        fee: 1200,
        availability: "Available",
        status: "Active"
    },
    {
        id: 5,
        name: "Dr. Meera Iyer",
        email: "meera.iyer@cloudnine.example",
        specialty: "Nutrition & Dietetics",
        qualification: "MSc (Clinical Nutrition)",
        experience: 4,
        branch: "Baner",
        fee: 500,
        availability: "On Leave",
        status: "Pending"
    },
    {
        id: 6,
        name: "Dr. Rohan Mehta",
        email: "rohan.mehta@cloudnine.example",
        specialty: "Fertility & IVF",
        qualification: "MBBS, MD, Fellowship in Reproductive Medicine",
        experience: 15,
        branch: "Kalyani Nagar",
        fee: 1500,
        availability: "Available",
        status: "Active"
    },
    {
        id: 7,
        name: "Dr. Sneha Patil",
        email: "sneha.patil@cloudnine.example",
        specialty: "Obstetrics & Gynaecology",
        qualification: "MBBS, DGO, DNB",
        experience: 8,
        branch: "Kalyani Nagar",
        fee: 800,
        availability: "In Consultation",
        status: "Active"
    },
    {
        id: 8,
        name: "Dr. Arjun Nair",
        email: "arjun.nair@cloudnine.example",
        specialty: "Paediatrics",
        qualification: "MBBS, DCH",
        experience: 6,
        branch: "Kalyani Nagar",
        fee: 650,
        availability: "On Leave",
        status: "Active"
    },
    {
        id: 9,
        name: "Dr. Farah Khan",
        email: "farah.khan@cloudnine.example",
        specialty: "Physiotherapy",
        qualification: "BPT, MPT (Women's Health)",
        experience: 7,
        branch: "Kalyani Nagar",
        fee: 600,
        availability: "Available",
        status: "Active"
    },
    {
        id: 10,
        name: "Dr. Neha Kulkarni",
        email: "neha.kulkarni@cloudnine.example",
        specialty: "Obstetrics & Gynaecology",
        qualification: "MBBS, MS (OBG), FMAS",
        experience: 13,
        branch: "Malad",
        fee: 1000,
        availability: "Available",
        status: "Active"
    },
    {
        id: 11,
        name: "Dr. Amit Verma",
        email: "amit.verma@cloudnine.example",
        specialty: "Paediatrics",
        qualification: "MBBS, MD",
        experience: 10,
        branch: "Malad",
        fee: 850,
        availability: "Available",
        status: "Active"
    },
    {
        id: 12,
        name: "Dr. Pooja Shah",
        email: "pooja.shah@cloudnine.example",
        specialty: "Fertility & IVF",
        qualification: "MBBS, DGO",
        experience: 5,
        branch: "Malad",
        fee: 750,
        availability: "On Leave",
        status: "Pending"
    },
    {
        id: 13,
        name: "Dr. Rahul Kapoor",
        email: "rahul.kapoor@cloudnine.example",
        specialty: "Neonatology",
        qualification: "MBBS, MD",
        experience: 16,
        branch: "Whitefield",
        fee: 1300,
        availability: "Available",
        status: "Active"
    },
    {
        id: 14,
        name: "Dr. Nisha Rao",
        email: "nisha.rao@cloudnine.example",
        specialty: "Paediatrics",
        qualification: "MBBS, DCH",
        experience: 8,
        branch: "Whitefield",
        fee: 700,
        availability: "Available",
        status: "Pending"
    },
    {
        id: 15,
        name: "Dr. Karan Malhotra",
        email: "karan.malhotra@cloudnine.example",
        specialty: "Obstetrics & Gynaecology",
        qualification: "MBBS, MS",
        experience: 3,
        branch: "Whitefield",
        fee: 600,
        availability: "On Leave",
        status: "Inactive"
    }
];

export default function HospitalDoctorsManagement({ onNavigate }) {
    const [search, setSearch] = useState("");
    const [branch, setBranch] = useState("All branches");
    const [specialty, setSpecialty] = useState("All specialties");
    const [availability, setAvailability] = useState("Any availability");
    const [status, setStatus] = useState("All statuses");
    const [page, setPage] = useState(1);

    const itemsPerPage = 10;

    const filteredDoctors = useMemo(() => {
        return doctorsData.filter((doctor) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                doctor.name.toLowerCase().includes(searchText) ||
                doctor.email.toLowerCase().includes(searchText) ||
                doctor.specialty.toLowerCase().includes(searchText);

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
    }, [search, branch, specialty, availability, status]);

    const totalPages = Math.ceil(filteredDoctors.length / itemsPerPage);

    const startIndex = (page - 1) * itemsPerPage;

    const currentDoctors = filteredDoctors.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    const totalDoctors = doctorsData.length;
    const activeDoctors = doctorsData.filter(
        (doctor) => doctor.status === "Active"
    ).length;
    const pendingDoctors = doctorsData.filter(
        (doctor) => doctor.status === "Pending"
    ).length;
    const inactiveDoctors = doctorsData.filter(
        (doctor) => doctor.status === "Inactive"
    ).length;

    function handleFilterChange(setter, value) {
        setter(value);
        setPage(1);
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
                    onClick={() => {
                        console.log("Add Doctor clicked");
                        onNavigate("Add Doctor");
                    }}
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

            <DoctorTable doctors={currentDoctors} />

            <DoctorPagination
                page={page}
                totalPages={totalPages}
                totalItems={filteredDoctors.length}
                itemsPerPage={itemsPerPage}
                onPageChange={setPage}
            />

        </div>
    );
}
