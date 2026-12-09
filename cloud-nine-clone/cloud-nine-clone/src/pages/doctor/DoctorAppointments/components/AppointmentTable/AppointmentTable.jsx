
import {
    Building2,
    Video,
    Eye,
    MoreHorizontal
} from "lucide-react";

import "./AppointmentTable.css";

export default function AppointmentTable({
    appointments,
    onView,
    onMore
}) {

    function getInitials(name = "") {
        return name
            .split(" ")
            .filter(Boolean)
            .map(word => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
    }

    function getAge(dob) {

        if (!dob) return null;

        const birthDate = new Date(dob);
        if (Number.isNaN(birthDate.getTime())) return null;

        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();

        const monthDifference = today.getMonth() - birthDate.getMonth();

        if (
            monthDifference < 0 ||
            (monthDifference === 0 && today.getDate() < birthDate.getDate())
        ) {
            age--;
        }

        return age;
    }

    return (
        <div className="appointment-table-box">

            <div className="appointment-table-scroll">

                <table className="appointment-table">

                    <thead>
                        <tr>
                            {/* <th>ID</th> */}
                            <th>Patient Details</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Type</th>
                            {/* <th>Reason for Visit</th> */}
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {appointments.length > 0 ? (

                            appointments.map((item) => {

                                const patientName = item.patientName || "Patient";

                                const date =
                                    item.appointmentDate || item.date || "Not available";

                                const time =
                                    item.appointmentTime || item.time || "Not available";

                                const type =
                                    item.consultationType || item.type || "In-clinic";

                                const age = getAge(item.patientDob);

                                return (

                                    <tr key={item.id}>

                                        {/* <td className="appointment-id">
                                            {item.id}
                                        </td> */}

                                        <td>
                                            <div className="patient-info">

                                                <div className="patient-avatar">
                                                    {getInitials(patientName)}
                                                </div>

                                                <div>
                                                    <strong>{patientName}</strong>

                                                    <small>
                                                        {age !== null
                                                            ? `${age} yrs`
                                                            : "Age not available"
                                                        }
                                                        {" · "}
                                                        {item.patientGender || "Not specified"}
                                                    </small>
                                                </div>

                                            </div>
                                        </td>

                                        <td>{date}</td>

                                        <td>{time}</td>

                                        <td>
                                            <span className={`type ${type === "Online" ? "online" : "clinic"}`}>

                                                {type === "Online" ? (
                                                    <Video size={15} />
                                                ) : (
                                                    <Building2 size={15} />
                                                )}

                                                {type}
                                            </span>
                                        </td>

                                        {/* <td className="reason">
                                            {item.reason || item.reasonForVisit || "Not provided"}
                                        </td> */}

                                        <td>
                                            <span className={`status ${(item.status || "Pending").toLowerCase()}`}>
                                                <span className="status-dot"></span>
                                                {item.status || "Pending"}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="table-actions">

                                                <button
                                                    title="View appointment"
                                                    onClick={() => onView?.(item)}
                                                >
                                                    <Eye size={18} />
                                                    <span>View</span>
                                                </button>

                                                <button
                                                    title="More actions"
                                                    onClick={() => onMore?.(item)}
                                                >
                                                    <MoreHorizontal size={19} />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                );
                            })

                        ) : (

                            <tr>
                                <td colSpan="8" className="no-data">
                                    No appointments found.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}
