
export default function BookingSuccess({
    appointmentId,
    doctor,
    date,
    time
}) {
    return (
        <section className="appointmentForm">

            <div className="bookingStepContainer">

                <h1>Appointment Booked Successfully!</h1>

                <p>Your appointment has been saved.</p>

                <p>
                    <strong>Appointment ID:</strong> {appointmentId}
                </p>

                <p>
                    <strong>Doctor:</strong> {doctor?.name}
                </p>

                <p>
                    <strong>Date:</strong> {date}
                </p>

                <p>
                    <strong>Time:</strong> {time}
                </p>

            </div>

        </section>
    );
}
