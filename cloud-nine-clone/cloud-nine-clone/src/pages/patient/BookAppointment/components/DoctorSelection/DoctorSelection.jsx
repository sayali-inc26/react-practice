
import DoctorCard from "../../../HomePage/components/doctorCard/DoctorCard";

export default function DoctorSelection({
    doctors,
    loading,
    error,
    onSelectDoctor
}) {
    return (
        <section className="appointmentForm">

            <h1>Experts on Cloudnine</h1>

            {loading ? (
                <p>Loading doctors...</p>
            ) : error ? (
                <p>{error}</p>
            ) : doctors.length > 0 ? (

                <div className="appointmentDoctorList">

                    {doctors.map((doctor) => (
                        <DoctorCard
                            key={doctor.id}
                            doctor={doctor}
                            onBookAppointment={() => onSelectDoctor(doctor)}
                        />
                    ))}

                </div>

            ) : (
                <p>No doctors available currently.</p>
            )}

        </section>
    );
}
