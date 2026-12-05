
import { Search } from "lucide-react";
import "./DoctorFilters.css";

export default function DoctorFilters({
    search,
    setSearch,
    branch,
    setBranch,
    specialty,
    setSpecialty,
    availability,
    setAvailability,
    status,
    setStatus
}) {
    return (
        <div className="doctor-filters">

            <div className="doctor-search">
                <Search size={19} />
                <input
                    type="text"
                    placeholder="Search by doctor name, email or specialty"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <select value={branch} onChange={(e) => setBranch(e.target.value)}>
                <option>All branches</option>
                <option>Baner</option>
                <option>Kalyani Nagar</option>
                <option>Malad</option>
                <option>Whitefield</option>
            </select>

            <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
            >
                <option>All specialties</option>
                <option>Obstetrics & Gynaecology</option>
                <option>Paediatrics</option>
                <option>Neonatology</option>
                <option>Fetal Medicine</option>
                <option>Nutrition & Dietetics</option>
                <option>Fertility & IVF</option>
                <option>Physiotherapy</option>
            </select>

            <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
            >
                <option>Any availability</option>
                <option>Available</option>
                <option>In Consultation</option>
                <option>On Leave</option>
            </select>

            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option>All statuses</option>
                <option>Active</option>
                <option>Pending</option>
                <option>Inactive</option>
            </select>

        </div>
    );
}
