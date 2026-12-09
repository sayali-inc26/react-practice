
import { useState, useEffect } from "react";

import {
    X,Phone,Mail,CalendarDays,Clock,Video,Building2,Stethoscope,FileText,Check,XCircle,CalendarClock,UserRound,MapPin,Hash
} from "lucide-react";

import "./AppointmentDetails.css";
import { updateAppointment } from "../../../../../services/appointmentService";

export default function AppointmentDetails({
    appointment,
    onClose,
    onUpdate
}) {

    const [reschedule, setReschedule] = useState(false);
    const [newDate, setNewDate] = useState("");
    const [newTime, setNewTime] = useState("");
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    async function handleAppointmentUpdate(updatedFields) {

        try {

            await updateAppointment(
                selectedAppointment.id,
                updatedFields
            );

            // Update the currently opened details modal
            setSelectedAppointment(previous => ({
                ...previous,
                ...updatedFields
            }));

        } catch (error) {

            console.error("Appointment update failed:", error);
            alert("Unable to update appointment.");
            throw error;
        }
    }

    useEffect(() => {

        if (appointment) {
            setNewDate(
                appointment.appointmentDate || appointment.date || ""
            );

            setNewTime("");
            setReschedule(false);
        }

    }, [appointment]);

    if (!appointment) return null;

    // Appointment fields
    const appointmentDate = appointment.appointmentDate || appointment.date || "Not available";

    const appointmentTime = appointment.appointmentTime || appointment.time || "Not available";

    const consultationType = appointment.consultationType || appointment.type || "In-clinic";

    // Patient information
    const patientName = appointment.patientName || "Not available";

    const patientPhone = appointment.patientPhone || appointment.phone || "Not available";

    const patientEmail = appointment.patientEmail || appointment.email || "Not available";

    const patientGender = appointment.patientGender || appointment.gender || "Not available";

    const patientDob = appointment.patientDob || "";

    const patientAge = getAge(patientDob);

    const initials = getInitials(patientName);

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
    async function updateStatus(status) {

        try {

            await onUpdate({
                ...appointment,
                status
            });

        } catch (error) {

            alert("Failed to update appointment status.");

        }
    }


    async function saveReschedule() {

        if (!newDate || !newTime) {
            alert("Please select date and time.");
            return;
        }

        const [hours, minutes] = newTime.split(":");

        const hour = Number(hours);

        const formattedTime =
            `${hour % 12 || 12}:${minutes} ${hour >= 12 ? "PM" : "AM"}`;

        try {

            await onUpdate({
                ...appointment,
                appointmentDate: newDate,
                appointmentTime: formattedTime,
                status: "Scheduled"
            });

            setReschedule(false);

        } catch (error) {

            alert("Failed to reschedule appointment.");

        }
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
                            Appointment ID:
                            <strong> {appointment.id}</strong>
                        </p>
                    </div>

                    <div className={`status ${(appointment.status || "Pending").toLowerCase()}`}>
                        <span className="status-dot"></span>
                        {appointment.status || "Pending"}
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
                            {initials}
                        </div>

                        <div className="modal-patient-details">

                            <h3>{patientName}</h3>

                            <p>
                                {patientAge !== null
                                    ? `${patientAge} years`
                                    : "Age not available"
                                }
                                {" · "}
                                {patientGender}
                            </p>

                            <div className="patient-contact">

                                <span>
                                    <Phone size={17} />
                                    {patientPhone}
                                </span>

                                <span>
                                    <Mail size={17} />
                                    {patientEmail}
                                </span>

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
                                <CalendarDays size={17} />
                                Appointment Date
                            </label>
                            <p>{appointmentDate}</p>
                        </div>

                        <div className="info-card">
                            <label>
                                <Clock size={17} />
                                Appointment Time
                            </label>
                            <p>{appointmentTime}</p>
                        </div>

                        <div className="info-card">
                            <label>Consultation Type</label>

                            <span className={`type ${consultationType === "Online" ? "online" : "clinic"}`}>
                                {consultationType === "Online" ? (
                                    <Video size={15} />
                                ) : (
                                    <Building2 size={15} />
                                )}

                                {consultationType}
                            </span>
                        </div>

                        <div className="info-card">
                            <label>
                                <Hash size={17} />
                                Appointment Status
                            </label>
                            <p>{appointment.status || "Pending"}</p>
                        </div>

                    </div>


                </section>

                {/* Doctor and Hospital Information */}
                <section className="modal-section">

                    <h4>DOCTOR & HOSPITAL INFORMATION</h4>

                    <div className="appointment-info-grid">

                        <div className="info-card">
                            <label>
                                <Stethoscope size={17} />
                                Doctor
                            </label>
                            <p>{appointment.doctorName || "Not available"}</p>
                        </div>


                        <div className="info-card">
                            <label>
                                <Building2 size={17} />
                                Hospital
                            </label>
                            <p>{appointment.hospitalName || "Not available"}</p>
                        </div>

                        <div className="info-card">
                            <label>
                                <MapPin size={17} />
                                Branch
                            </label>
                            <p>{appointment.branchName || "Not available"}</p>
                        </div>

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
                                    onClick={() => updateStatus("Rejected")}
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
                            appointment.status !== "Cancelled" &&
                            appointment.status !== "Rejected" && (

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

                                    {reschedule
                                        ? "Save Changes"
                                        : "Reschedule"
                                    }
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
