import {
    Building2,
    MapPin,
    Phone,
    Mail,
    UserRound,
    Pencil,
    Power
} from "lucide-react";

import "./BranchInfo.css";

export default function BranchInfo({ branch, onEdit, onToggleStatus }) {
    return (
        <div className="branch-info">

            <div className="branch-info-top">

                <div className="branch-heading">
                    <div className="branch-big-icon">
                        <Building2 size={32} />
                    </div>

                    <div>
                        <h2>{branch.name}</h2>
                        <p>{branch.code}</p>

                        <span className={`branch-status ${branch.status?.toLowerCase()}`}>
                            ● {branch.status}
                        </span>
                    </div>
                </div>

                <div className="branch-actions">
                    <button className="edit-btn" onClick={onEdit}>
                        <Pencil size={17} />
                        Edit Branch
                    </button>

                    <button className="status-btn" onClick={onToggleStatus}>
                        <Power size={17} />
                        {branch.status?.toLowerCase() === "active"
                            ? "Deactivate"
                            : "Activate"}
                    </button>
                </div>

            </div>

            {branch.description && (
                <p className="branch-description">{branch.description}</p>
            )}

            <div className="branch-info-bottom">

                <div className="branch-info-item">
                    <small>ADDRESS</small>
                    <p>
                        <MapPin size={17} />
                        {branch.address}
                    </p>
                </div>

                <div className="branch-info-item">
                    <small>CONTACT NUMBER</small>
                    <p>
                        <Phone size={17} />
                        {branch.phone}
                    </p>
                </div>

                <div className="branch-info-item">
                    <small>EMAIL ADDRESS</small>
                    <p>
                        <Mail size={17} />
                        {branch.email}
                    </p>
                </div>

                <div className="branch-info-item">
                    <small>BRANCH MANAGER</small>
                    <p>
                        <UserRound size={17} />
                        {branch.manager}
                    </p>
                </div>

            </div>
        </div>
    );
}