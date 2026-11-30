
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

    const handleViewProfile = () => {

        dispatch(setSelectedDoctor(doctor));

        navigate(`/doctors/doctorDetails/${doctor.id}`);
    };

    const handleAppointment = () => {

        dispatch(setSelectedDoctor(doctor));

        if (onBookAppointment) {
            onBookAppointment(doctor);
        }
    };

    return (
        <div className="doctorCard">

            <div className="doctorInfo">

                <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="doctorImage"
                />

                <div className="doctorDetails">

                    <h3>{doctor.name}</h3>

                    <p className="doctorSpeciality">
                        {doctor.speciality}
                    </p>

                    <p>
                        <Stethoscope size={18} />
                        {doctor.qualification}
                    </p>

                    <p>
                        <Languages size={18} />
                        {doctor.languages}
                    </p>

                    <p>
                        <MapPin size={18} />
                        {doctor.location}
                    </p>

                </div>

            </div>

            <div className="doctorButtons">

                <button
                    className="profileBtn"
                    onClick={handleViewProfile}
                >
                    View Full Profile
                </button>

                <button
                    className="appointmentBtn"
                    onClick={handleAppointment}
                >
                    Book an Appointment
                </button>

            </div>

        </div>
    );
}
