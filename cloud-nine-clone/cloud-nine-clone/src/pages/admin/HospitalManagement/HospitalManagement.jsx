import { useMemo, useState } from "react";
import { Eye, MoreHorizontal, ArrowUpDown, Building2 } from "lucide-react";
import {
    PageHeader, ActionButton, AddButton, ExportButton,
    SearchBar, Status, Pagination
} from "../components/Common/Common";
import "./HospitalManagement.css";

const hospitalData = [
    { id: "HSP-001", name: "Cloudnine Hospital, Jayanagar", email: "jayanagar@cloudninecare.com", city: "Bengaluru", branches: 6, doctors: 48, status: "Active", date: "2026-01-12" },
    { id: "HSP-002", name: "Cloudnine Hospital, Malad", email: "malad@cloudninecare.com", city: "Mumbai", branches: 4, doctors: 36, status: "Active", date: "2026-02-04" },
    { id: "HSP-003", name: "Cloudnine Hospital, Sector 14", email: "gurugram@cloudninecare.com", city: "Gurugram", branches: 3, doctors: 28, status: "Active", date: "2026-03-19" },
    { id: "HSP-004", name: "Cloudnine Hospital, Kalyani Nagar", email: "pune@cloudninecare.com", city: "Pune", branches: 2, doctors: 24, status: "Pending", date: "2026-11-28" },
    { id: "HSP-005", name: "Cloudnine Hospital, T. Nagar", email: "chennai@cloudninecare.com", city: "Chennai", branches: 3, doctors: 32, status: "Active", date: "2026-04-08" },
    { id: "HSP-006", name: "Cloudnine Hospital, Whitefield", email: "whitefield@cloudninecare.com", city: "Bengaluru", branches: 2, doctors: 20, status: "Active", date: "2026-05-16" },
    { id: "HSP-007", name: "Cloudnine Hospital, Baner", email: "baner@cloudninecare.com", city: "Pune", branches: 1, doctors: 15, status: "Pending", date: "2026-06-21" }
];

export default function HospitalManagement({ onNavigate }) {
   
    const [hospitals] = useState(hospitalData);
    const [search, setSearch] = useState("");
    const [city, setCity] = useState("All cities");
    const [status, setStatus] = useState("All statuses");
    const [page, setPage] = useState(1);
    const [menu, setMenu] = useState("");

    const pageSize = 5;
    const filtered = useMemo(() => hospitals.filter((hospital) => {
        const matchesSearch = `${hospital.name} ${hospital.id} ${hospital.email}`.toLowerCase().includes(search.toLowerCase());
        const matchesCity = city === "All cities" || hospital.city === city;
        const matchesStatus = status === "All statuses" || hospital.status === status;
        return matchesSearch && matchesCity && matchesStatus;
    }), [hospitals, search, city, status]);

    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

    function exportData() {
        const rows = ["Hospital,Location,Branches,Doctors,Status,Registered", ...filtered.map((x) =>
            `"${x.name}",${x.city},${x.branches},${x.doctors},${x.status},${x.date}`
        )];
        const file = new Blob([rows.join("\n")], { type: "text/csv" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(file);
        link.download = "hospitals.csv";
        link.click();
        URL.revokeObjectURL(link.href);
    }

    return (
        <div className="hospital-page">
            <PageHeader
                title="Hospital Management"
                description="Manage your hospital network, branches and account access."
            >
                <ExportButton onClick={exportData} />
                <ActionButton onClick={() => onNavigate("Branch Management")}>
                    <Building2 size={17} /> Manage Branches
                </ActionButton>
                <AddButton onClick={() => onNavigate("Add Hospital")}>Add Hospital</AddButton>
            </PageHeader>

            <div className="hospital-tabs">
                <button className="tab-active">All hospitals <b>{hospitals.length}</b></button>
                <span>{hospitals.filter(x => x.status === "Active").length} active</span>
            </div>

            <div className="table-card">
                <div className="table-tools">
                    <SearchBar value={search} onChange={(value) => { setSearch(value); setPage(1); }} placeholder="Search hospitals..." />
                    <select value={city} onChange={(e) => { setCity(e.target.value); setPage(1); }}>
                        <option>All cities</option>
                        {[...new Set(hospitals.map(x => x.city))].map(x => <option key={x}>{x}</option>)}
                    </select>
                    <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
                        <option>All statuses</option>
                        <option>Active</option>
                        <option>Pending</option>
                    </select>
                </div>

                <div className="table-scroll">
                    <table className="data-table">
                        <thead>
                            <tr>
                                {["Hospital", "Location", "Branches", "Doctors", "Status", "Registered"].map(x =>
                                    <th key={x}>{x} <ArrowUpDown size={14} /></th>
                                )}
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visible.map((hospital, index) => (
                                <tr key={hospital.id}>
                                    <td>
                                        <div className="hospital-name">
                                            <div className={`hospital-avatar avatar-${index % 3}`}>CH</div>
                                            <div>
                                                <strong>{hospital.name}</strong>
                                                <small>{hospital.id} · {hospital.email}</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{hospital.city}</td>
                                    <td>{hospital.branches}</td>
                                    <td>{hospital.doctors}</td>
                                    <td><Status value={hospital.status} /></td>
                                    <td>{hospital.date}</td>
                                    <td>
                                        <div className="row-actions">
                                            <button title="View hospital" onClick={() => alert(`Viewing ${hospital.name}`)}><Eye size={18} /></button>
                                            <button title="More actions" onClick={() => setMenu(menu === hospital.id ? "" : hospital.id)}><MoreHorizontal size={19} /></button>
                                            {menu === hospital.id && (
                                                <div className="action-menu">
                                                    <button onClick={() => alert(`Edit ${hospital.name}`)}>Edit</button>
                                                    <button onClick={() => alert(`Manage ${hospital.name}`)}>Manage</button>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {visible.length === 0 && <tr><td colSpan="7" className="empty-row">No hospitals found.</td></tr>}
                        </tbody>
                    </table>
                </div>

                <Pagination
                    page={page} pages={pages} onChange={setPage}
                    start={filtered.length ? (page - 1) * pageSize + 1 : 0}
                    end={Math.min(page * pageSize, filtered.length)}
                    total={filtered.length} itemName="hospitals"
                />
            </div>

            <div className="page-note">© 2026 Cloudnine Healthcare. All rights reserved.</div>
        </div>
    );
}
