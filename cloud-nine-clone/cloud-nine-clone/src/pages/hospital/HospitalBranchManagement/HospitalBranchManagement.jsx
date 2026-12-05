
import { useState } from "react";
import {
    Building2,
    CheckCircle,
    CircleSlash,
    Stethoscope,
    Plus,
    Search
} from "lucide-react";

import StatCard from "../HospitalDashboardHome/components/StatCard/StatCard";
import BranchCard from "../../../components/common/BranchCard/BranchCard";

import "./HospitalBranchManagement.css";

const branches = [
    {
        id: 1,
        name: "Cloudnine Bengaluru - Whitefield",
        code: "BR-004 · CN-BLR-WTF",
        address: "ITPL Main Road, Whitefield, Bengaluru, Karnataka 560066",
        phone: "+91 80 5550 0144",
        email: "whitefield@cloudnine.example",
        manager: "Deepak Hegde",
        doctors: 2,
        appointments: 0,
        status: "Inactive",
        city: "Bengaluru"
    },
    {
        id: 2,
        name: "Cloudnine Mumbai - Malad",
        code: "BR-003 · CN-MUM-MLD",
        address: "Link Road, Mindspace, Malad West, Mumbai, Maharashtra 400064",
        phone: "+91 22 5550 0133",
        email: "malad@cloudnine.example",
        manager: "Rhea D'Souza",
        doctors: 4,
        appointments: 266,
        status: "Active",
        city: "Mumbai"
    },
    {
        id: 3,
        name: "Cloudnine Pune - Baner",
        code: "BR-001 · CN-PUN-BNR",
        address: "Survey No. 110/11, Baner Road, Baner, Pune, Maharashtra 411045",
        phone: "+91 20 5550 0111",
        email: "baner@cloudnine.example",
        manager: "Sunita Gokhale",
        doctors: 5,
        appointments: 389,
        status: "Active",
        city: "Pune"
    },
    {
        id: 4,
        name: "Cloudnine Pune - Kalyani Nagar",
        code: "BR-002 · CN-PUN-KLN",
        address: "Plot 14, North Avenue, Kalyani Nagar, Pune, Maharashtra 411006",
        phone: "+91 20 5550 0122",
        email: "kalyaninagar@cloudnine.example",
        manager: "Nikhil Bhosale",
        doctors: 4,
        appointments: 378,
        status: "Active",
        city: "Pune"
    }
];

export default function HospitalBranchManagement({ setActive,onViewBranch  }) {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All statuses");
    const [city, setCity] = useState("All cities");
    const [sort, setSort] = useState("Branch name");

    const activeBranches = branches.filter(
        (branch) => branch.status === "Active"
    ).length;

    const totalDoctors = branches.reduce(
        (total, branch) => total + branch.doctors,
        0
    );

    const filteredBranches = branches
        .filter((branch) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                branch.name.toLowerCase().includes(searchText) ||
                branch.address.toLowerCase().includes(searchText);

            const matchesStatus =
                status === "All statuses" || branch.status === status;

            const matchesCity =
                city === "All cities" || branch.city === city;

            return matchesSearch && matchesStatus && matchesCity;
        })
        .sort((a, b) => {
            if (sort === "Branch name") {
                return a.name.localeCompare(b.name);
            }

            if (sort === "Doctors") {
                return b.doctors - a.doctors;
            }

            if (sort === "Appointments") {
                return b.appointments - a.appointments;
            }

            return 0;
        });

    return (
        <div className="branch-page">

            {/* Page Heading */}
            <div className="branch-page-heading">
                <div>
                    <h2>Branch Management</h2>
                    <p>Manage all branches under your hospital.</p>
                </div>

                <button
                    className="add-branch-btn"
                    onClick={() => setActive("Add Branch")}
                >
                    <Plus size={18} />
                    Add New Branch
                </button>
            </div>

            {/* Statistics */}
            <div className="branch-stats">

                <StatCard
                    icon={Building2}
                    value={branches.length}
                    label="Total Branches"
                    color="purple"
                />

                <StatCard
                    icon={CheckCircle}
                    value={activeBranches}
                    label="Active Branches"
                    color="green"
                />

                <StatCard
                    icon={CircleSlash}
                    value={branches.length - activeBranches}
                    label="Inactive Branches"
                    color="orange"
                />

                <StatCard
                    icon={Stethoscope}
                    value={totalDoctors}
                    label="Total Doctors Across Branches"
                    color="pink"
                />

            </div>

            {/* Search and Filters */}
            <div className="branch-filters">

                <div className="branch-search">
                    <Search size={19} />
                    <input
                        type="text"
                        placeholder="Search branch by name or location"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option>All statuses</option>
                    <option>Active</option>
                    <option>Inactive</option>
                </select>

                <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                >
                    <option>All cities</option>
                    <option>Pune</option>
                    <option>Mumbai</option>
                    <option>Bengaluru</option>
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option>Branch name</option>
                    <option>Doctors</option>
                    <option>Appointments</option>
                </select>

            </div>

            {/* Branch Cards */}
            <div className="branch-list">

                {filteredBranches.length > 0 ? (
                    filteredBranches.map((branch) => (
                        <BranchCard
                            key={branch.id}
                            branch={branch}
                            onViewBranch={onViewBranch}
                            // setActive={setActive}
                        />
                    ))
                ) : (
                    <div className="no-branches">
                        <Building2 size={35} />
                        <h3>No branches found</h3>
                        <p>Try changing your search or filters.</p>
                    </div>
                )}

            </div>

        </div>
    );
}
