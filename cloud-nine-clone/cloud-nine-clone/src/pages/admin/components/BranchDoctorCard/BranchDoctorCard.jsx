import {
    GraduationCap,
    BriefcaseBusiness,
    IndianRupee
} from "lucide-react";

import "./BranchDoctorCard.css";

export default function BranchDoctorCard({ doctor, onViewDoctor }) {
    const initials = doctor.name
        .replace("Dr. ", "")
        .split(" ")
        .map((word) => word[0])
        .join("");

    return (
        <div className="branch-doctor-card">

            <div className="doctor-card-heading">
                <div className="doctor-avatar">
                    {initials}
                </div>

                <div>
                    <h3>{doctor.name}</h3>
                    <p className="doctor-specialty">{doctor.specialty}</p>

                    <span className={`doctor-status ${doctor.status.toLowerCase().replace(" ", "-")}`}>
                        ● {doctor.status}
                    </span>
                </div>
            </div>

            <div className="doctor-card-details">
                <p>
                    <GraduationCap size={17} />
                    {doctor.qualification}
                </p>

                <p>
                    <BriefcaseBusiness size={17} />
                    {doctor.experience} years experience
                </p>

                <p>
                    <IndianRupee size={17} />
                    ₹{doctor.fee} consultation fee
                </p>
            </div>

            <button className="view-doctor-btn" onClick={onViewDoctor}>
                View Doctor Profile
            </button>

        </div>
    );
}