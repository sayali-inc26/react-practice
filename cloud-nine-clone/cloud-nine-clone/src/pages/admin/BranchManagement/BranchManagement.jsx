
import { useEffect, useMemo, useState } from "react";

import {
    Eye,
    MoreHorizontal,
    ArrowUpDown,
    X
} from "lucide-react";

import {
    PageHeader,
    ActionButton,
    AddButton,
    ExportButton,
    SearchBar,
    Status,
    Pagination
} from "../components/Common/Common";

import { listenBranches, addBranch } from "../../../services/branchService";
import { listenHospitals } from "../../../services/hospitalService";

import "./BranchManagement.css";


export default function BranchManagement({ onNavigate, onViewBranch }) {

    // BRANCHES FROM FIRESTORE
    const [branches, setBranches] = useState([]);

    // HOSPITALS FROM FIRESTORE
    const [hospitals, setHospitals] = useState([]);

    const [branchesLoading, setBranchesLoading] = useState(true);
    const [hospitalsLoading, setHospitalsLoading] = useState(true);

    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // SEARCH AND FILTERS
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All statuses");
    const [page, setPage] = useState(1);

    // MODAL AND ACTION MENU
    const [showModal, setShowModal] = useState(false);
    const [menu, setMenu] = useState("");

    // BRANCH FORM
    const [form, setForm] = useState({
        name: "",
        hospitalId: "",
        address: "",
        city: "",
        phone: "",
        status: "Active"
    });


    // FETCH BRANCHES AND HOSPITALS
    useEffect(() => {

        const unsubscribeBranches = listenBranches(

            (data) => {
                setBranches(data);
                setBranchesLoading(false);
            },

            (error) => {
                setError(error.message);
                setBranchesLoading(false);
            }

        );


        const unsubscribeHospitals = listenHospitals(

            (data) => {
                setHospitals(data);
                setHospitalsLoading(false);
            },

            (error) => {
                setError(error.message);
                setHospitalsLoading(false);
            }

        );


        return () => {
            unsubscribeBranches();
            unsubscribeHospitals();
        };

    }, []);


    // UPDATE FORM
    function update(name, value) {

        setForm({
            ...form,
            [name]: value
        });

    }


    // SEARCH AND STATUS FILTER
    const filtered = useMemo(() => {

        return branches.filter((branch) => {

            const matchesSearch =
                `${branch.name} ${branch.branchCode} ${branch.hospitalName} ${branch.city}`
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesStatus =
                status === "All statuses" ||
                branch.status === status;

            return matchesSearch && matchesStatus;

        });

    }, [branches, search, status]);


    // PAGINATION
    const pageSize = 5;

    const pages = Math.max(
        1,
        Math.ceil(filtered.length / pageSize)
    );

    const visible = filtered.slice(
        (page - 1) * pageSize,
        page * pageSize
    );


    // RESET PAGE WHEN FILTER CHANGES
    useEffect(() => {
        setPage(1);
    }, [search, status]);


    // ADD BRANCH
    async function createBranch(e) {

        e.preventDefault();

        try {

            setSaving(true);

            setError("");

            if (hospitals.length === 0) {
                throw new Error("Please add a hospital first.");
            }

            if (!hospitals.some(hospital => hospital.id === form.hospitalId)) {
                throw new Error("Please select a valid hospital.");
            }

            const branchId = await addBranch(form);

            console.log("Branch added successfully:", branchId);

            alert("Branch added successfully!");

            // RESET FORM
            setForm({
                name: "",
                hospitalId: "",
                address: "",
                city: "",
                phone: "",
                status: "Active"
            });

            setShowModal(false);

            setMenu("");

            setPage(1);

        } catch (error) {

            console.error("Error adding branch:", error);

            alert(error.message || "Failed to add branch.");

        } finally {

            setSaving(false);

        }

    }


    // EXPORT BRANCHES
    function exportData() {

        const rows = [
            "Branch,Hospital,City,Contact,Doctors,Status",

            ...filtered.map(branch =>
                `"${branch.name}","${branch.hospitalName}",${branch.city},${branch.phone},${branch.doctorsCount || 0},${branch.status}`
            )
        ];

        const file = new Blob(
            [rows.join("\n")],
            { type: "text/csv" }
        );

        const link = document.createElement("a");

        link.href = URL.createObjectURL(file);

        link.download = "branches.csv";

        link.click();

        URL.revokeObjectURL(link.href);

    }


    // LOADING
    if (branchesLoading || hospitalsLoading) {

        return (
            <div className="branch-page">
                Loading branches and hospitals...
            </div>
        );

    }


    // ERROR
    if (error) {

        return (
            <div className="branch-page">
                <p>{error}</p>
                <ActionButton onClick={() => setError("")}>
                    Close
                </ActionButton>
            </div>
        );

    }


    return (

        <div className="branch-page">

            <PageHeader
                title="Branch Management"
                description="Manage branch locations, doctors and operational status."
            >

                <ExportButton onClick={exportData} />

                <AddButton onClick={() => setShowModal(true)}>
                    Add Branch
                </AddButton>

            </PageHeader>


            {/* BRANCH COUNTS */}

            <div className="branch-tabs">

                <button className="tab-active">
                    All branches <b>{branches.length}</b>
                </button>

                <span>
                    {branches.filter(x => x.status === "Active").length} active
                </span>

            </div>


            {/* BRANCH TABLE */}

            <div className="table-card">

                <div className="branch-tools">

                    <SearchBar
                        value={search}
                        onChange={setSearch}
                        placeholder="Search branches..."
                    />

                    <select
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                    >

                        <option>All statuses</option>
                        <option>Active</option>
                        <option>Pending</option>

                    </select>

                </div>



                <div className="table-scroll">

                    <table className="data-table">

                        <thead>
                            <tr>
                                {[
                                    "Branch ID",
                                    "Branch",
                                    "Hospital",
                                    "City",
                                    "Contact number",
                                    "Doctors",
                                    "Status"
                                ].map(x => (
                                    <th key={x}>
                                        {x} <ArrowUpDown size={14} />
                                    </th>
                                ))}

                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {visible.map((branch, index) => (

                                <tr key={branch.firebaseId}>

                                    <td>
                                        <strong>{branch.branchCode || "-"}</strong>
                                    </td>

                                    <td>
                                        <div className="branch-name">

                                            <div className={`branch-avatar avatar-${index % 3}`}>
                                                {branch.name?.slice(0, 1).toUpperCase()}
                                            </div>

                                            <div>
                                                <strong>{branch.name}</strong>
                                                <small>{branch.address}</small>
                                            </div>

                                        </div>
                                    </td>

                                    <td>{branch.hospitalName}</td>

                                    <td>{branch.city}</td>

                                    <td>{branch.phone}</td>

                                    <td>{branch.doctorsCount || 0}</td>

                                    <td>
                                        <Status value={branch.status} />
                                    </td>

                                    <td>

                                        <div className="row-actions">

                                            <button
                                                title="View branch"
                                                onClick={() => onViewBranch?.(branch)}
                                            >
                                                <Eye size={18} />
                                            </button>

                                            <button
                                                title="More actions"
                                                onClick={() =>
                                                    setMenu(
                                                        menu === branch.firebaseId
                                                            ? ""
                                                            : branch.firebaseId
                                                    )
                                                }
                                            >
                                                <MoreHorizontal size={19} />
                                            </button>

                                            {menu === branch.firebaseId && (

                                                <div className="action-menu">

                                                    <button
                                                        onClick={() => {
                                                            onViewBranch?.(branch);
                                                            setMenu("");
                                                        }}
                                                    >
                                                        View Details
                                                    </button>

                                                    <button
                                                        onClick={() => alert("Edit functionality coming soon")}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => alert("Manage functionality coming soon")}
                                                    >
                                                        Manage
                                                    </button>

                                                </div>

                                            )}

                                        </div>

                                    </td>

                                </tr>

                            ))}

                            {visible.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="empty-row">
                                        No branches found.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>



                <Pagination
                    page={page}
                    pages={pages}
                    onChange={setPage}
                    start={filtered.length ? (page - 1) * pageSize + 1 : 0}
                    end={Math.min(page * pageSize, filtered.length)}
                    total={filtered.length}
                    itemName="branches"
                />

            </div>


            {/* ADD BRANCH MODAL */}

            {showModal && (

                <div
                    className="modal-bg"
                    onMouseDown={e => {
                        if (e.target === e.currentTarget && !saving) {
                            setShowModal(false);
                        }
                    }}
                >

                    <form
                        className="branch-modal"
                        onSubmit={createBranch}
                    >

                        <div className="modal-head">

                            <h2>Add Branch</h2>

                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                disabled={saving}
                            >
                                <X size={20} />
                            </button>

                        </div>


                        <p>
                            Add a new branch under an existing hospital.
                        </p>


                        <div className="modal-grid">


                            {/* BRANCH NAME */}

                            <label>
                                Branch name <em>*</em>

                                <input
                                    required
                                    value={form.name}
                                    onChange={e => update("name", e.target.value)}
                                    placeholder="Enter branch name"
                                />

                            </label>


                            {/* HOSPITAL DROPDOWN */}

                            <label>
                                Hospital <em>*</em>

                                <select
                                    required
                                    value={form.hospitalId}
                                    onChange={e => {

                                        const selectedHospital = hospitals.find(
                                            hospital => hospital.id === e.target.value
                                        );

                                        setForm({
                                            ...form,
                                            hospitalId: e.target.value,
                                            city: selectedHospital?.city || ""
                                        });

                                    }}
                                >

                                    <option value="">
                                        {hospitals.length === 0
                                            ? "No hospitals available"
                                            : "Select hospital"}
                                    </option>


                                    {hospitals.map(hospital => (

                                        <option
                                            key={hospital.id}
                                            value={hospital.id}
                                        >
                                            {hospital.name}
                                        </option>

                                    ))}

                                </select>

                            </label>


                            {/* ADDRESS */}

                            <label>
                                Address <em>*</em>

                                <input
                                    required
                                    value={form.address}
                                    onChange={e => update("address", e.target.value)}
                                    placeholder="Enter branch address"
                                />

                            </label>


                            {/* CITY */}

                            <label>
                                City <em>*</em>

                                <input
                                    required
                                    value={form.city}
                                    onChange={e => update("city", e.target.value)}
                                    placeholder="Enter city"
                                />

                            </label>


                            {/* PHONE */}

                            <label>
                                Contact number <em>*</em>

                                <input
                                    required
                                    type="tel"
                                    value={form.phone}
                                    onChange={e => update("phone", e.target.value)}
                                    placeholder="Enter contact number"
                                />

                            </label>


                            {/* STATUS */}

                            <label>
                                Account status

                                <select
                                    value={form.status}
                                    onChange={e => update("status", e.target.value)}
                                >

                                    <option>Active</option>
                                    <option>Pending</option>

                                </select>

                            </label>

                        </div>


                        {/* MODAL BUTTONS */}

                        <div className="modal-actions">

                            <button
                                type="button"
                                className="action-btn"
                                onClick={() => setShowModal(false)}
                                disabled={saving}
                            >
                                Cancel
                            </button>


                            <button
                                className="action-btn primary"
                                type="submit"
                                disabled={saving || hospitals.length === 0}
                            >
                                {saving ? "Saving..." : "✓ Create Branch"}
                            </button>

                        </div>

                    </form>

                </div>

            )}

        </div>

    );

}
