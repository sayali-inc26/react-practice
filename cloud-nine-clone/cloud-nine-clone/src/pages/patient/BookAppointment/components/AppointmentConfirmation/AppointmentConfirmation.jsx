
export default function AppointmentConfirmation({
    doctor,
    formData,
    location,
    date,
    time,
    error,
    isBooking,
    onConfirm
}) {
    return (
        <section className="appointmentForm">

            <h1>Appointment Details</h1>

            <div className="bookingStepContainer">

                <h2>Appointment Summary</h2>

                <p>
                    <strong>Patient:</strong> {formData.name}
                </p>

                <p>
                    <strong>Email:</strong> {formData.email}
                </p>

                <p>
                    <strong>Phone:</strong> {formData.phone}
                </p>

                <p>
                    <strong>Doctor:</strong> {doctor.name}
                </p>

                <p>
                    <strong>Hospital:</strong> {doctor.hospitalName || "Not available"}
                </p>

                <p>
                    <strong>Location:</strong> {location}
                </p>

                <p>
                    <strong>Date:</strong> {date}
                </p>

                <p>
                    <strong>Time:</strong> {time}
                </p>

                {error && (
                    <p className="bookingError">{error}</p>
                )}

                <button
                    type="button"
                    className="continueBtn"
                    onClick={onConfirm}
                    disabled={isBooking}
                >
                    {isBooking ? "Booking..." : "Confirm Appointment"}
                </button>

            </div>

        </section>
    );
}
