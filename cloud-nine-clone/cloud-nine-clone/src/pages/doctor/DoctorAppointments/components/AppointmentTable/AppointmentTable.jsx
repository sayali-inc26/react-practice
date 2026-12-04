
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

    return (
        <div className="appointment-table-box">

            <div className="appointment-table-scroll">

                <table className="appointment-table">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Patient Details</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Type</th>
                            <th>Reason for Visit</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {appointments.length > 0 ? (

                            appointments.map((item) => (

                                <tr key={item.id}>

                                    <td className="appointment-id">
                                        {item.id}
                                    </td>

                                    <td>
                                        <div className="patient-info">

                                            <div className="patient-avatar">
                                                {item.initials}
                                            </div>

                                            <div>
                                                <strong>{item.patientName}</strong>
                                                <small>
                                                    {item.age} yrs · {item.gender}
                                                </small>
                                            </div>

                                        </div>
                                    </td>

                                    <td>{item.date}</td>

                                    <td>{item.time}</td>

                                    <td>
                                        <span className={`type ${item.type === "Online" ? "online" : "clinic"}`}>

                                            <span>
                                                {item.type === "Online" ? (
                                                    <Video size={15} />
                                                ) : (
                                                    <Building2 size={15} />
                                                )}
                                            </span>

                                           <span> {item.type}</span>
                                        </span>
                                    </td>

                                    <td className="reason">
                                        {item.reason}
                                    </td>

                                    <td>
                                        <span className={`status ${item.status.toLowerCase()}`}>
                                            <span className="status-dot"></span>
                                            {item.status}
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

                            ))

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
