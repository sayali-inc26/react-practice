
import { MoreVertical, Eye } from "lucide-react";
import "./DoctorTable.css";
import { useNavigate } from "react-router-dom";

export default function DoctorTable({ doctors }) {

    const navigate = useNavigate();

    console.log("Doctor data:", doctors);
    console.log("Doctor ID:", doctors.id);
    console.log("Firebase ID:", doctors.firebaseId);

    if (doctors.length === 0) {
        return (
            <div className="no-doctors">
                No doctors found matching your filters.
            </div>
        );
    }

    return (
        <div className="doctor-table-card">
            <div className="doctor-table-scroll">
                <table className="doctor-table">
                    <thead>
                        <tr>
                            <th>Doctor ID</th>
                            <th>Doctor</th>
                            <th>Specialty & Qualifications</th>
                            <th>Experience</th>
                            <th>Assigned Branch</th>
                            <th>Fee</th>
                            {/* <th>Availability</th> */}
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {doctors.map((doctor) => {
                            const name = doctor.name || "Doctor";

                            const initials = name
                                .replace("Dr. ", "")
                                .split(" ")
                                .map((word) => word[0])
                                .join("")
                                .slice(0, 2)
                                .toUpperCase();

                            const qualification =
                                doctor.qualifications ||
                                doctor.qualification ||
                                "-";

                            const fee = doctor.fee ?? doctor.consultationFee;

                            const branchName =
                                doctor.branchName || doctor.branch || "-";

                            const hospitalName =
                                doctor.hospitalName || doctor.hospital || "-";

                            return (
                                <tr key={doctor.firebaseId}>
                                    <td>
                                        <strong>{doctor.doctorCode || "-"}</strong>
                                    </td>

                                    <td>
                                        <div className="doctor-name-cell">
                                            <div className="doctor-avatar">
                                                {initials}
                                            </div>

                                            <div>
                                                <strong>{name}</strong>
                                                <small>{doctor.email || "-"}</small>
                                            </div>
                                        </div>
                                    </td>

                                    <td>
                                        <div className="doctor-specialty">
                                            <strong>
                                                {doctor.specialty || "-"}
                                            </strong>
                                            <small>
                                                {Array.isArray(qualification)
                                                    ? qualification.join(", ")
                                                    : qualification}
                                            </small>
                                        </div>
                                    </td>

                                    <td>
                                        {doctor.experience ?? "-"} yrs
                                    </td>

                                    <td>
                                        {hospitalName} – {branchName}
                                    </td>

                                    <td>
                                        {fee != null
                                            ? `₹${Number(fee).toLocaleString("en-IN")}`
                                            : "-"}
                                    </td>
                                    {/* 
                                    <td>
                                        <span
                                            className={`availability-status ${(doctor.availability || "")
                                                .toLowerCase()
                                                .replaceAll(" ", "-")}`}
                                        >
                                            {doctor.availability || "-"}
                                        </span>
                                    </td> */}

                                    <td>
                                        <span
                                            className={`doctor-status ${(doctor.status || "pending").toLowerCase()}`}
                                        >
                                            {doctor.status || "Pending"}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="doctor-action-btn"
                                            title="More actions"
                                            onClick={() =>

                                                navigate(`/doctors/dotorProfile/${doctors.id}`)
                                            }
                                        >
                                            <Eye size={19} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
