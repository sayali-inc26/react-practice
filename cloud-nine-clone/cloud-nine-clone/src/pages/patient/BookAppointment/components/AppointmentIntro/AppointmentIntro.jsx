
export default function AppointmentIntro({ onBookOnline, onCallback }) {
    return (
        <section className="appointmentIntro">

            <p>
                Booking an appointment at Cloudnine is as simple
                as ABC. Just fill in the details or request a
                callback right now.
            </p>

            <div className="appointmentButtons">

                <button
                    className="callbackBtn"
                    onClick={onCallback}
                >
                    Request Callback
                </button>

                <button
                    className="onlineBtn"
                    onClick={onBookOnline}
                >
                    Book Online
                </button>

            </div>

        </section>
    );
}
