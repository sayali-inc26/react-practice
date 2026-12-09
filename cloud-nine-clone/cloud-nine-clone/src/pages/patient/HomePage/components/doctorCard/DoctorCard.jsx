
import "./DoctorCard.css";

import {
    Stethoscope,
    Languages,
    MapPin
} from "lucide-react";

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { setSelectedDoctor } from "../../../../../redux/doctorSlice";

export default function DoctorCard({ doctor, onBookAppointment }) {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    // const handleViewProfile = () => {

    //     dispatch(setSelectedDoctor(doctor));

    //     navigate(`/doctors/doctorDetails/${doctor.id}`);
    // };

    const handleViewProfile = () => {

        const doctorForRedux = {
            ...doctor,

            createdAt: doctor.createdAt?.toDate
                ? doctor.createdAt.toDate().toISOString()
                : doctor.createdAt,

            updatedAt: doctor.updatedAt?.toDate
                ? doctor.updatedAt.toDate().toISOString()
                : doctor.updatedAt
        };

        dispatch(setSelectedDoctor(doctorForRedux));

        navigate(`/doctors/doctorDetails/${doctor.id}`);

    };

    // const handleAppointment = () => {

    //     dispatch(setSelectedDoctor(doctor));

    //     if (onBookAppointment) {
    //         onBookAppointment(doctor);
    //     }
    // };

    const handleAppointment = () => {

        if (!doctor?.id) {
            console.error("Doctor Firestore ID missing:", doctor);
            return;
        }

        onBookAppointment?.(doctor);

    };

    return (
        <div className="doctorCard">

            <div className="doctorInfo">


                <img
                    src={doctor.profileImageUrl || doctor.image || ""}
                    alt={doctor.name || "Doctor"}
                    className="doctorImage"
                />

                <div className="doctorDetails">

                    <h3>{doctor.name || "Doctor Name"}</h3>

                    <p className="doctorSpeciality">
                        {doctor.specialty || doctor.speciality || "Speciality not added"}
                    </p>

                    <p>
                        <Stethoscope size={18} />
                        {doctor.qualifications || doctor.qualification || "Qualification not added"}
                    </p>

                    <p>
                        <Languages size={18} />
                        {Array.isArray(doctor.languages)
                            ? doctor.languages.join(", ")
                            : doctor.languages || "Languages not added"}
                    </p>

                    <p>
                        <MapPin size={18} />
                        {doctor.branchName || doctor.location || "Branch not added"}
                        {doctor.city ? `, ${doctor.city}` : ""}
                    </p>

                    <p>
                        {doctor.hospitalName || ""}
                    </p>

                </div>


            </div>

            <div className="doctorButtons">

                <button
                    type="button"
                    className="profileBtn"
                    onClick={handleViewProfile}
                >
                    View Full Profile
                </button>

                <button
                    type="button"
                    className="appointmentBtn"
                    onClick={handleAppointment}
                >
                    Book an Appointment
                </button>

            </div>

        </div>
    );
}
