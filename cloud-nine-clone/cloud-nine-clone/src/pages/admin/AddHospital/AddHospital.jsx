import { useState } from "react";
import { ArrowLeft, Upload } from "lucide-react";
import { PageHeader, ActionButton, AddButton } from "../components/Common/Common";
import "./AddHospital.css";

export default function AddHospital({ onNavigate }) {
    const [form, setForm] = useState({
        name: "", email: "", phone: "", address: "",
        city: "", state: "", pincode: "", license: "", description: ""
    });
    const [logo, setLogo] = useState(null);

    function update(name, value) {
        setForm({ ...form, [name]: value });
    }

    function submit(e) {
        e.preventDefault();
        console.log("Hospital details:", form, logo);
        alert("Hospital details saved (demo). Connect this form to your API.");
        onNavigate("/hospitals");
    }

    return (
        <div className="add-hospital-page">
            <PageHeader
                title="Add Hospital"
                description="Create an account and complete its administrative details."
            >
                <ActionButton onClick={() => onNavigate("Hospital Management")}><ArrowLeft size={16} /> Back</ActionButton>
            </PageHeader>

            <form className="hospital-form" onSubmit={submit}>
                <h2>Hospital information</h2>

                <div className="form-grid">
                    <label>
                        Hospital name <em>*</em>
                        <input required value={form.name} onChange={e => update("name", e.target.value)} />
                    </label>

                    <label>
                        Hospital email <em>*</em>
                        <input required type="email" value={form.email} onChange={e => update("email", e.target.value)} />
                    </label>

                    <label>
                        Contact number <em>*</em>
                        <input required type="tel" value={form.phone} onChange={e => update("phone", e.target.value)} />
                    </label>

                    <label>
                        Hospital logo
                        <span className="file-input">
                            <Upload size={17} />
                            <input type="file" accept="image/*" onChange={e => setLogo(e.target.files[0])} />
                        </span>
                        {logo && <small className="file-name">{logo.name}</small>}
                    </label>

                    <label>
                        Address <em>*</em>
                        <input required value={form.address} onChange={e => update("address", e.target.value)} />
                    </label>

                    <label>
                        City <em>*</em>
                        <input required value={form.city} onChange={e => update("city", e.target.value)} />
                    </label>

                    <label>
                        State <em>*</em>
                        <input required value={form.state} onChange={e => update("state", e.target.value)} />
                    </label>

                    <label>
                        Pincode <em>*</em>
                        <input required inputMode="numeric" value={form.pincode} onChange={e => update("pincode", e.target.value)} />
                    </label>

                    <label>
                        Registration / license number <em>*</em>
                        <input required value={form.license} onChange={e => update("license", e.target.value)} />
                    </label>

                    <label className="full-field">
                        Description
                        <textarea rows="4" value={form.description} onChange={e => update("description", e.target.value)} />
                    </label>
                </div>

                <div className="form-actions">
                    <ActionButton onClick={() => onNavigate("/hospitals")}>Cancel</ActionButton>
                    <button className="action-btn primary" type="submit">Save Hospital</button>
                </div>
            </form>
        </div>
    );
}
