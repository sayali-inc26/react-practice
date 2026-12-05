import { useMemo, useState } from "react";
import { Eye, MoreHorizontal, ArrowUpDown, X } from "lucide-react";
import {
    PageHeader, ActionButton, AddButton, ExportButton,
    SearchBar, Status, Pagination
} from "../components/Common/Common";
import "./BranchManagement.css";

const branchData = [
    { id: "BR-001", name: "Jayanagar", hospital: "Cloudnine Hospital, Jayanagar", city: "Bengaluru", phone: "+91 80 4020 2222", doctors: 18, status: "Active" },
    { id: "BR-002", name: "JP Nagar", hospital: "Cloudnine Hospital, Jayanagar", city: "Bengaluru", phone: "+91 80 4020 2233", doctors: 15, status: "Active" },
    { id: "BR-003", name: "Banashankari", hospital: "Cloudnine Hospital, Jayanagar", city: "Bengaluru", phone: "+91 80 4020 2244", doctors: 15, status: "Active" },
    { id: "BR-004", name: "Malad", hospital: "Cloudnine Hospital, Malad", city: "Mumbai", phone: "+91 22 6166 6666", doctors: 16, status: "Active" },
    { id: "BR-005", name: "T. Nagar", hospital: "Cloudnine Hospital, T. Nagar", city: "Chennai", phone: "+91 44 4050 4050", doctors: 14, status: "Active" },
    { id: "BR-006", name: "Kalyani Nagar", hospital: "Cloudnine Hospital, Kalyani Nagar", city: "Pune", phone: "+91 20 4000 1212", doctors: 12, status: "Pending" }
];

const hospitalOptions = [
    "Cloudnine Hospital, Jayanagar",
    "Cloudnine Hospital, Malad",
    "Cloudnine Hospital, T. Nagar",
    "Cloudnine Hospital, Kalyani Nagar"
];

export default function BranchManagement({onNavigate, onViewBranch  }) {
    const [branches, setBranches] = useState(branchData);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All statuses");
    const [page, setPage] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [menu, setMenu] = useState("");
    const [form, setForm] = useState({ name: "", hospital: "", address: "", city: "", phone: "", status: "Active" });

    const pageSize = 5;
    const filtered = useMemo(() => branches.filter(branch => {
        const matchesSearch = `${branch.name} ${branch.id} ${branch.hospital} ${branch.city}`.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = status === "All statuses" || branch.status === status;
        return matchesSearch && matchesStatus;
    }), [branches, search, status]);

    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

    function createBranch(e) {
        e.preventDefault();
        const newBranch = {
            ...form,
            id: `BR-${String(branches.length + 1).padStart(3, "0")}`,
            doctors: 0
        };
        setBranches([...branches, newBranch]);
        setForm({ name: "", hospital: "", address: "", city: "", phone: "", status: "Active" });
        setShowModal(false);
        setPage(Math.ceil((filtered.length + 1) / pageSize));
    }

    function exportData() {
        const rows = ["Branch,Hospital,City,Contact,Doctors,Status", ...filtered.map(x =>
            `"${x.name}","${x.hospital}",${x.city},${x.phone},${x.doctors},${x.status}`
        )];
        const file = new Blob([rows.join("\n")], { type: "text/csv" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(file);
        link.download = "branches.csv";
        link.click();
        URL.revokeObjectURL(link.href);
    }

    return (
        <div className="branch-page">
            <PageHeader
                title="Branch Management"
                description="Manage branch locations, doctors and operational status."
            >
                <ExportButton onClick={exportData} />
                <AddButton onClick={() => setShowModal(true)}>Add Branch</AddButton>
            </PageHeader>

            <div className="branch-tabs">
                <button className="tab-active">All branches <b>{branches.length}</b></button>
                <span>{branches.filter(x => x.status === "Active").length} active</span>
            </div>

            <div className="table-card">
                <div className="branch-tools">
                    <SearchBar value={search} onChange={value => { setSearch(value); setPage(1); }} placeholder="Search branches..." />
                    <select value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}>
                        <option>All statuses</option>
                        <option>Active</option>
                        <option>Pending</option>
                    </select>
                </div>

                <div className="table-scroll">
                    <table className="data-table">
                        <thead>
                            <tr>
                                {["Branch", "Hospital", "City", "Contact number", "Doctors", "Status"].map(x =>
                                    <th key={x}>{x} <ArrowUpDown size={14} /></th>
                                )}
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visible.map((branch, index) => (
                                <tr key={branch.id}>
                                    <td>
                                        <div className="branch-name">
                                            <div className={`branch-avatar avatar-${index % 3}`}>{branch.name.slice(0, 1).toUpperCase()}</div>
                                            <div><strong>{branch.name}</strong><small>{branch.id}</small></div>
                                        </div>
                                    </td>
                                    <td>{branch.hospital}</td>
                                    <td>{branch.city}</td>
                                    <td>{branch.phone}</td>
                                    <td>{branch.doctors}</td>
                                    <td><Status value={branch.status} /></td>
                                    <td>
                                        <div className="row-actions">
                                            <button title="View branch" onClick={() => alert(`Viewing ${branch.name}`)}><Eye size={18} /></button>
                                            <button title="More actions" onClick={() => setMenu(menu === branch.id ? "" : branch.id)}><MoreHorizontal size={19} /></button>
                                            {menu === branch.id && (
                                                <div className="action-menu">
                                                    <button onClick={() => alert(`Edit ${branch.name}`)}>Edit</button>
                                                    <button onClick={() => alert(`Manage ${branch.name}`)}>Manage</button>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {visible.length === 0 && <tr><td colSpan="7" className="empty-row">No branches found.</td></tr>}
                        </tbody>
                    </table>
                </div>

                <Pagination
                    page={page} pages={pages} onChange={setPage}
                    start={filtered.length ? (page - 1) * pageSize + 1 : 0}
                    end={Math.min(page * pageSize, filtered.length)}
                    total={filtered.length} itemName="branches"
                />
            </div>

            {showModal && (
                <div className="modal-bg" onMouseDown={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
                    <form className="branch-modal" onSubmit={createBranch}>
                        <div className="modal-head">
                            <h2>Add Branch</h2>
                            <button type="button" onClick={() => setShowModal(false)}><X size={20} /></button>
                        </div>
                        <p>Sample workspace · Manage branch locations, doctors and operational status.</p>

                        <div className="modal-grid">
                            <label>Branch name <em>*</em>
                                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                            </label>
                            <label>Hospital <em>*</em>
                                <select required value={form.hospital} onChange={e => setForm({ ...form, hospital: e.target.value })}>
                                    <option value="">Select hospital</option>
                                    {hospitalOptions.map(x => <option key={x}>{x}</option>)}
                                </select>
                            </label>
                            <label>Address <em>*</em>
                                <input required value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
                            </label>
                            <label>City <em>*</em>
                                <input required value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
                            </label>
                            <label>Contact number <em>*</em>
                                <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                            </label>
                            <label>Account status
                                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                                    <option>Active</option>
                                    <option>Pending</option>
                                </select>
                            </label>
                        </div>

                        <div className="modal-actions">
                            <ActionButton onClick={() => setShowModal(false)}>Cancel</ActionButton>
                            <button className="action-btn primary" type="submit">✓ Create Branch</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
