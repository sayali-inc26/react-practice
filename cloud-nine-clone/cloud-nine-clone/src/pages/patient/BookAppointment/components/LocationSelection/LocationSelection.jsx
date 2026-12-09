
import { MapPin } from "lucide-react";

export default function LocationSelection({
    doctor,
    selectedLocation,
    onSelectLocation,
    onContinue
}) {
    const location =
        doctor.branchName ||
        doctor.location ||
        doctor.hospitalName;

    return (
        <section className="appointmentForm">

            <h1>Select Location</h1>

            <div className="bookingStepContainer">

                <h2>{doctor.name}</h2>

                <p>Please select location to book</p>

                <div className="bookingOptions">

                    <button
                        type="button"
                        className={
                            selectedLocation === location
                                ? "selectedBookingOption"
                                : ""
                        }
                        onClick={() => onSelectLocation(location)}
                    >
                        <MapPin size={17} />
                        {location || "Location not available"}
                    </button>

                </div>

                <button
                    type="button"
                    className="continueBtn"
                    disabled={!location || !selectedLocation}
                    onClick={onContinue}
                >
                    Continue
                </button>

            </div>

        </section>
    );
}
