
import "./HospitalCard.css";
import { MapPin, Star } from "lucide-react";

export default function HospitalCard({ hospital }) {

    return (
        <div className="hospitalCard">

            <div className="hospitalImage">

                <img
                    src={hospital.image}
                    alt={hospital.name}
                />

                <div className="hospitalRating">
                    <span className="googleLetter">G</span>
                    <span>{hospital.rating}</span>
                    <Star size={15} fill="#ffad32" color="#ffad32" />
                    <Star size={15} fill="#ffad32" color="#ffad32" />
                    <Star size={15} fill="#ffad32" color="#ffad32" />
                    <Star size={15} fill="#ffad32" color="#ffad32" />
                    <Star size={15} fill="#ffad32" color="#ffad32" />
                </div>

            </div>

            <div className="hospitalDetails">

                <h3>
                    {hospital.location}, {hospital.city}
                </h3>

                <div className="hospitalActions">

                    <button className="knowMoreBtn">
                        Know More
                    </button>

                    <a
                        href={hospital.mapLink}
                        target="_blank"
                        rel="noreferrer"
                        className="hospitalMapBtn"
                    >
                        <MapPin size={22} />
                    </a>

                </div>

            </div>

        </div>
    );
}
