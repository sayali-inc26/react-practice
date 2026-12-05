
import { MoreVertical } from "lucide-react";
import "./DoctorTable.css";

export default function DoctorTable({ doctors }) {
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
                            <th>Doctor</th>
                            <th>Specialty & Qualifications</th>
                            <th>Experience</th>
                            <th>Assigned Branch</th>
                            <th>Fee</th>
                            <th>Availability</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {doctors.map((doctor) => (
                            <tr key={doctor.id}>

                                <td>
                                    <div className="doctor-name-cell">
                                        <div className="doctor-avatar">
                                            {doctor.name
                                                .replace("Dr. ", "")
                                                .split(" ")
                                                .map((word) => word[0])
                                                .join("")
                                                .slice(0, 2)
                                                .toUpperCase()}
                                        </div>

                                        <div>
                                            <strong>{doctor.name}</strong>
                                            <small>{doctor.email}</small>
                                        </div>
                                    </div>
                                </td>

                                <td>
                                    <div className="doctor-specialty">
                                        <strong>{doctor.specialty}</strong>
                                        <small>{doctor.qualification}</small>
                                    </div>
                                </td>

                                <td>{doctor.experience} yrs</td>

                                {/* <td>Cloudnine Pune – {doctor.branch}</td> */}

                                <td>
                                    {doctor.branch === "Malad"
                                        ? "Cloudnine Mumbai"
                                        : doctor.branch === "Whitefield"
                                            ? "Cloudnine Bengaluru"
                                            : "Cloudnine Pune"} – {doctor.branch}
                                </td>
                                <td>₹{doctor.fee != null
                                    ? `₹${doctor.fee.toLocaleString("en-IN")}`
                                    : "-"}</td>

                                <td>
                                    <span
                                        className={`availability-status ${(doctor.availability ||"")
                                            .toLowerCase()
                                            .replaceAll(" ", "-")}`}
                                    >
                                        {doctor.availability}
                                    </span>
                                </td>

                                <td>
                                    <span
                                        className={`doctor-status ${doctor.status.toLowerCase()}`}
                                    >
                                        {doctor.status}
                                    </span>
                                </td>

                                <td>
                                    <button
                                        className="doctor-action-btn"
                                        title="More actions"
                                        onClick={() =>
                                            alert(`Actions for ${doctor.name}`)
                                        }
                                    >
                                        <MoreVertical size={19} />
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
