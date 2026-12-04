
import { Check, X, ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import "./PendingApprovals.css";

export default function PendingApprovals({
    doctors,
    hospitals,
    onDecision,
    search
}) {
    const [detail, setDetail] = useState(null);

    // Combine pending doctor and hospital applications
    const items = useMemo(() => {
        return [
            ...doctors
                .filter((x) => x.status === "pending")
                .map((x) => ({
                    ...x,
                    type: "Doctor",
                    title: x.name || x.fullName || "Doctor",
                    sub: x.specialty || x.specialization || "Medical specialist"
                })),

            ...hospitals
                .filter((x) => x.status === "pending")
                .map((x) => ({
                    ...x,
                    type: "Hospital",
                    title: x.name || "Hospital",
                    sub: x.city || x.address || "Hospital branch"
                }))
        ]
            .filter((x) =>
                `${x.title} ${x.sub} ${x.type}`
                    .toLowerCase()
                    .includes(search.toLowerCase())
            )
            .slice(0, 5);
    }, [doctors, hospitals, search]);

    return (
        <section className="panel approvals">

            {/* Panel Header */}
            <div className="panel-head">
                <div>
                    <h3>Pending Approvals</h3>
                    <p>New applications waiting for your review</p>
                </div>

                <span className="view-all">
                    View all approvals
                    <ArrowRight size={15} />
                </span>
            </div>

            {/* Approvals Table */}
            <div className="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>NAME / ACCOUNT</th>
                            <th>TYPE</th>
                            <th>STATUS</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>

                    <tbody>
                        {items.map((x) => (
                            <tr key={x.type + x.id}>
                                <td>
                                    <div className="person">
                                        <b>
                                            {x.title
                                                .split(" ")
                                                .map((y) => y[0])
                                                .slice(0, 2)
                                                .join("")
                                                .toUpperCase()}
                                        </b>

                                        <div>
                                            <strong>{x.title}</strong>
                                            <small>{x.sub}</small>
                                        </div>
                                    </div>
                                </td>

                                <td>{x.type}</td>

                                <td>
                                    <em>● Pending</em>
                                </td>

                                <td>
                                    <div className="actions">

                                        {/* Approve Button */}
                                        <button
                                            className="yes"
                                            title="Approve"
                                            onClick={() =>
                                                onDecision(x, "approved")
                                            }
                                        >
                                            <Check size={17} />
                                        </button>

                                        {/* Reject Button */}
                                        <button
                                            className="no"
                                            title="Reject"
                                            onClick={() =>
                                                onDecision(x, "rejected")
                                            }
                                        >
                                            <X size={17} />
                                        </button>

                                        {/* Details Button */}
                                        <button
                                            className="details"
                                            onClick={() => setDetail(x)}
                                        >
                                            Details
                                        </button>

                                    </div>
                                </td>
                            </tr>
                        ))}

                        {/* Empty State */}
                        {!items.length && (
                            <tr>
                                <td colSpan="4" className="empty">
                                    No pending approvals found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Footer */}
            <footer>
                {items.length} pending requests shown
            </footer>

            {/* Application Details Modal */}
            {detail && (
                <div
                    className="modal-bg"
                    onClick={() => setDetail(null)}
                >
                    <div
                        className="modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="modal-x"
                            onClick={() => setDetail(null)}
                        >
                            ×
                        </button>

                        <small>{detail.type} application</small>

                        <h3>{detail.title}</h3>

                        <p>{detail.sub}</p>

                        {detail.email && (
                            <p>Email: {detail.email}</p>
                        )}

                        {detail.phone && (
                            <p>Phone: {detail.phone}</p>
                        )}

                        <div>
                            <button
                                onClick={() => {
                                    onDecision(detail, "approved");
                                    setDetail(null);
                                }}
                            >
                                Approve
                            </button>

                            <button
                                onClick={() => {
                                    onDecision(detail, "rejected");
                                    setDetail(null);
                                }}
                            >
                                Reject
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </section>
    );
}
