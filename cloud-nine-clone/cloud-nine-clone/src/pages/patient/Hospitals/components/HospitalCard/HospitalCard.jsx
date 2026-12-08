
import "./HospitalCard.css";
import { MapPin, Building2, Phone } from "lucide-react";

export default function HospitalCard({ hospital }) {

    // Here hospital actually represents a branch
    const branch = hospital;

    return (
        <div className="hospitalCard">

            <div className="hospitalImage">

                <img src="https://cdn.prod.website-files.com/5ee7039040ea6efb80d7521c/67af3aca5ea7636eeac9b7ff_Varthur-Road-centre.jpg" alt="" />

                {/* <div className="hospital-no-image">
                    <Building2 size={45} />
                    <h3>{branch.name || "Cloudnine Branch"}</h3>
                </div> */}

                {/* {branch.branchCode && (
                    <span className="branch-code">
                        {branch.branchCode}
                    </span>
                )} */}

            </div>

            <div className="hospitalDetails">

                <h3>{branch.name}</h3>

                <p>
                    <Building2 size={15} />
                    {branch.hospitalName || "Cloudnine Hospital"}
                </p>

                <p>
                    <MapPin size={15} />
                    {branch.address || "Address not available"}
                    {branch.city ? `, ${branch.city}` : ""}
                    {branch.state ? `, ${branch.state}` : ""}
                </p>

                {branch.phone && (
                    <p>
                        <Phone size={15} />
                        {branch.phone}
                    </p>
                )}

                <div className="hospitalActions">

                    <button
                        type="button"
                        className="knowMoreBtn"
                    >
                        Know More
                    </button>

                    {branch.mapLink && (
                        <a
                            href={branch.mapLink}
                            target="_blank"
                            rel="noreferrer"
                            className="hospitalMapBtn"
                        >
                            <MapPin size={22} />
                        </a>
                    )}

                </div>

            </div>

        </div>
    );
}
