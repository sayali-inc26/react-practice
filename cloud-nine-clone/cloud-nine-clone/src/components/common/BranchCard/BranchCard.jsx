
import {
    Building2,
    MapPin,
    Phone,
    Mail,
    UserRound,
    UsersRound,
    CalendarDays
} from "lucide-react";

import "./BranchCard.css";

export default function BranchCard({ branch, setActive }) {
    return (
        <div className="branch-card">

            {/* Branch Heading */}
            <div className="branch-card-heading">

                <div className="branch-card-icon">
                    <Building2 size={25} />
                </div>

                <div className="branch-card-title">
                    <h3>{branch.name}</h3>
                    <p>{branch.code}</p>

                    <span className={`branch-status ${branch.status.toLowerCase()}`}>
                        ● {branch.status}
                    </span>
                </div>

            </div>

            {/* Branch Information */}
            <div className="branch-card-info">

                <div>
                    <MapPin size={17} />
                    <span>{branch.address}</span>
                </div>

                <div>
                    <Phone size={17} />
                    <span>{branch.phone}</span>
                </div>

                <div>
                    <Mail size={17} />
                    <span>{branch.email}</span>
                </div>

                <div>
                    <UserRound size={17} />
                    <span>Manager: {branch.manager}</span>
                </div>

            </div>

            {/* Branch Statistics */}
            <div className="branch-card-stats">

                <div className="branch-card-stat doctors">
                    <div>
                        <UsersRound size={15} />
                        <span>Doctors</span>
                    </div>
                    <strong>{branch.doctors}</strong>
                </div>

                <div className="branch-card-stat appointments">
                    <div>
                        <CalendarDays size={15} />
                        <span>Appointments</span>
                    </div>
                    <strong>{branch.appointments}</strong>
                </div>

            </div>

            {/* Actions */}
            <div className="branch-card-actions">

                <button
                    className="view-branch-btn"
                    onClick={() => setActive("Branch Details")}
                >
                    View Details
                </button>

                <button
                    className="manage-doctors-btn"
                    onClick={() => setActive("Doctor Management")}
                >
                    Manage Doctors
                </button>

            </div>

        </div>
    );
}
