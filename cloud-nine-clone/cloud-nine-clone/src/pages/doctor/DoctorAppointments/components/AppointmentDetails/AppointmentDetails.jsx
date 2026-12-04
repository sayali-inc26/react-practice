
import { useState } from "react";

import {
    X,
    Phone,
    Mail,
    CalendarDays,
    Clock,
    Video,
    Building2,
    Stethoscope,
    FileText,
    Check,
    XCircle,
    CalendarClock
} from "lucide-react";

import "./AppointmentDetails.css";

export default function AppointmentDetails({
    appointment,
    onClose,
    onUpdate
}) {

    const [reschedule, setReschedule] = useState(false);
    const [newDate, setNewDate] = useState(appointment.date);
    const [newTime, setNewTime] = useState("");

    if (!appointment) return null;

    function updateStatus(status) {
        onUpdate({
            ...appointment,
            status
        });
    }

    function saveReschedule() {

        if (!newDate || !newTime) {
            alert("Please select date and time.");
            return;
        }

        const [hours, minutes] = newTime.split(":");
        const hour = Number(hours);

        const formattedTime =
            `${hour % 12 || 12}:${minutes} ${hour >= 12 ? "PM" : "AM"}`;

        onUpdate({
            ...appointment,
            date: newDate,
            time: formattedTime,
            status: "Scheduled"
        });
    }

    return (

        <div className="modal-overlay" onClick={onClose}>

            <div
                className="appointment-modal"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}
                <div className="modal-header">

                    <div>
                        <h2>Appointment Details</h2>

                        <p>
                            Appointment ID: <strong>{appointment.id}</strong>
                        </p>
                    </div>

                    <div className={`status ${appointment.status.toLowerCase()}`}>
                        <span className="status-dot"></span>
                        {appointment.status}
                    </div>

                    <button className="modal-close" onClick={onClose}>
                        <X size={21} />
                    </button>

                </div>

                {/* Patient Information */}
                <section className="modal-section">

                    <h4>PATIENT INFORMATION</h4>

                    <div className="modal-patient">

                        <div className="modal-avatar">
                            {appointment.initials}
                        </div>

                        <div className="modal-patient-details">

                            <h3>{appointment.patientName}</h3>

                            <p>
                                {appointment.age} yrs · {appointment.gender}
                                {appointment.patientId && ` · ID ${appointment.patientId}`}
                            </p>

                            <div className="patient-contact">

                                {appointment.phone && (
                                    <span>
                                        <Phone size={17} />
                                        {appointment.phone}
                                    </span>
                                )}

                                {appointment.email && (
                                    <span>
                                        <Mail size={17} />
                                        {appointment.email}
                                    </span>
                                )}

                            </div>

                        </div>

                    </div>

                </section>

                {/* Appointment Information */}
                <section className="modal-section">

                    <h4>APPOINTMENT INFORMATION</h4>

                    <div className="appointment-info-grid">

                        <div className="info-card">
                            <label>
                                <CalendarDays size={17} /> Date
                            </label>
                            <p>{appointment.date}</p>
                        </div>

                        <div className="info-card">
                            <label>
                                <Clock size={17} /> Time
                            </label>
                            <p>{appointment.time}</p>
                        </div>

                        <div className="info-card">
                            <label>Consultation Type</label>

                            <span className={`type ${appointment.type === "Online" ? "online" : "clinic"}`}>
                                {appointment.type === "Online" ? (
                                    <Video size={15} />
                                ) : (
                                    <Building2 size={15} />
                                )}
                                {appointment.type}
                            </span>
                        </div>

                    </div>

                    <div className="info-card full-info">
                        <label>
                            <Stethoscope size={17} /> Reason for Visit
                        </label>
                        <p>{appointment.reason}</p>
                    </div>

                    <div className="info-card full-info">
                        <label>
                            <FileText size={17} /> Patient Symptoms & Notes
                        </label>
                        <p>
                            {appointment.notes || "No additional notes available."}
                        </p>
                    </div>

                </section>

                {/* Reschedule Form */}
                {reschedule && (

                    <div className="reschedule-box">

                        <h4>RESCHEDULE APPOINTMENT</h4>

                        <label>
                            New Date
                            <input
                                type="date"
                                value={newDate}
                                onChange={(e) => setNewDate(e.target.value)}
                            />
                        </label>

                        <label>
                            New Time
                            <input
                                type="time"
                                value={newTime}
                                onChange={(e) => setNewTime(e.target.value)}
                            />
                        </label>

                    </div>

                )}

                {/* Actions */}
                <div className="modal-actions">

                    <div>

                        {appointment.status === "Pending" && (
                            <>
                                <button
                                    className="accept-btn"
                                    onClick={() => updateStatus("Confirmed")}
                                >
                                    <Check size={18} />
                                    Accept Appointment
                                </button>

                                <button
                                    className="reject-btn"
                                    onClick={() => updateStatus("Cancelled")}
                                >
                                    <XCircle size={18} />
                                    Reject
                                </button>
                            </>
                        )}

                        {(appointment.status === "Confirmed" ||
                          appointment.status === "Scheduled") && (

                            <button
                                className="accept-btn"
                                onClick={() => updateStatus("Completed")}
                            >
                                <Check size={18} />
                                Mark as Completed
                            </button>

                        )}

                        {appointment.status !== "Completed" &&
                         appointment.status !== "Cancelled" && (

                            <button
                                className="reschedule-btn"
                                onClick={() => {
                                    if (reschedule) {
                                        saveReschedule();
                                    } else {
                                        setReschedule(true);
                                    }
                                }}
                            >
                                <CalendarClock size={18} />
                                {reschedule ? "Save Changes" : "Reschedule"}
                            </button>

                        )}

                    </div>

                    <button className="close-btn" onClick={onClose}>
                        Close
                    </button>

                </div>

            </div>

        </div>
    );
}
