
import { useState } from "react";

import { ArrowLeft, Upload } from "lucide-react";

import {
    PageHeader,
    ActionButton
} from "../../../pages/admin/components/Common/Common";

import "./AddDoctor.css";

// Hospital List
const hospitals = [
    "Cloudnine Hospital, Jayanagar",
    "Cloudnine Hospital, Malad",
    "Cloudnine Hospital, Sector 14",
    "Cloudnine Hospital, Kalyani Nagar",
    "Cloudnine Hospital, T. Nagar",
    "Cloudnine Hospital, Banjara Hills",
    "Cloudnine Hospital, Whitefield"
];

// Demo branch options.
// Replace these with actual branch records from your database later.
const branches = [
    "Main Branch",
    "Branch 1",
    "Branch 2",
    "Branch 3"
];

export default function AddDoctor({ onNavigate }) {

    // Form State
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        gender: "",
        dob: "",
        qualifications: "",
        experience: "",
        languages: "",
        fee: "",
        specialty: "",
        hospital: "",
        branch: "",
        consultationType: "",
        biography: "",
        status: "Active"
    });

    const [profileImage, setProfileImage] = useState(null);

    // Update Form Fields
    function update(name, value) {
        setForm(old => ({
            ...old,
            [name]: value,

            // Reset branch when hospital changes
            ...(name === "hospital" ? { branch: "" } : {})
        }));
    }

    // Handle Profile Image
    function handleImage(e) {
        const file = e.target.files[0];

        if (file) {
            setProfileImage(file);
        }
    }

    // Submit Form
    function submit(e) {
        e.preventDefault();

        console.log("Doctor Details:", form);
        console.log("Profile Image:", profileImage);

        alert(
            "Doctor details saved successfully (demo). Connect Firebase to create the doctor account."
        );

        onNavigate("Doctor Management");
    }

    return (

        <div className="add-doctor-page">

            {/* Page Header */}
            <PageHeader
                title="Add Doctor"
                description="Create an account and complete its administrative details."
            >

                <ActionButton
                    onClick={() => onNavigate("Doctor Management")}
                >
                    <ArrowLeft size={16} />
                    Back
                </ActionButton>

            </PageHeader>

            {/* Doctor Form */}
            <form
                className="doctor-form"
                onSubmit={submit}
            >

                <h2>Doctor information</h2>

                <div className="doctor-form-grid">

                    {/* Doctor Name */}
                    <label>
                        Doctor name <em>*</em>

                        <input
                            type="text"
                            placeholder="Enter doctor name"
                            value={form.name}
                            onChange={e => update("name", e.target.value)}
                            required
                        />
                    </label>

                    {/* Email */}
                    <label>
                        Email address <em>*</em>

                        <input
                            type="email"
                            placeholder="Enter email address"
                            value={form.email}
                            onChange={e => update("email", e.target.value)}
                            required
                        />
                    </label>

                    {/* Phone */}
                    <label>
                        Phone number <em>*</em>

                        <input
                            type="tel"
                            placeholder="Enter phone number"
                            value={form.phone}
                            onChange={e => update("phone", e.target.value)}
                            pattern="[0-9+\-\s]{10,15}"
                            title="Enter a valid phone number"
                            required
                        />
                    </label>

                    {/* Profile Image */}
                    <label>
                        Profile image

                        <span className="doctor-file-input">

                            <Upload size={17} />

                            <span>
                                {profileImage
                                    ? profileImage.name
                                    : "Choose profile image"}
                            </span>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImage}
                            />

                        </span>
                    </label>

                    {/* Gender */}
                    <label>
                        Gender

                        <select
                            value={form.gender}
                            onChange={e => update("gender", e.target.value)}
                        >
                            <option value="">Select gender</option>
                            <option value="Female">Female</option>
                            <option value="Male">Male</option>
                            <option value="Other">Other</option>
                        </select>
                    </label>

                    {/* DOB */}
                    <label>
                        Date of birth

                        <input
                            type="date"
                            value={form.dob}
                            onChange={e => update("dob", e.target.value)}
                        />
                    </label>

                    {/* Qualifications */}
                    <label>
                        Qualifications <em>*</em>

                        <input
                            type="text"
                            placeholder="e.g. MBBS, MD, MS"
                            value={form.qualifications}
                            onChange={e => update("qualifications", e.target.value)}
                            required
                        />
                    </label>

                    {/* Experience */}
                    <label>
                        Experience (years) <em>*</em>

                        <input
                            type="number"
                            min="0"
                            placeholder="Enter years of experience"
                            value={form.experience}
                            onChange={e => update("experience", e.target.value)}
                            required
                        />
                    </label>

                    {/* Languages */}
                    <label>
                        Languages spoken

                        <input
                            type="text"
                            placeholder="e.g. English, Hindi, Marathi"
                            value={form.languages}
                            onChange={e => update("languages", e.target.value)}
                        />
                    </label>

                    {/* Consultation Fee */}
                    <label>
                        Consultation fee (₹) <em>*</em>

                        <input
                            type="number"
                            min="0"
                            placeholder="Enter consultation fee"
                            value={form.fee}
                            onChange={e => update("fee", e.target.value)}
                            required
                        />
                    </label>

                    {/* Specialty */}
                    <label>
                        Specialty <em>*</em>

                        <select
                            value={form.specialty}
                            onChange={e => update("specialty", e.target.value)}
                            required
                        >
                            <option value="">Select specialty</option>
                            <option>Obstetrics & Gynaecology</option>
                            <option>Paediatrics</option>
                            <option>Fertility & IVF</option>
                            <option>Neonatology</option>
                            <option>Nutrition & Dietetics</option>
                        </select>
                    </label>

                    {/* Associated Hospital */}
                    <label>
                        Associated hospital <em>*</em>

                        <select
                            value={form.hospital}
                            onChange={e => update("hospital", e.target.value)}
                            required
                        >
                            <option value="">Select associated hospital</option>

                            {hospitals.map(hospital => (
                                <option key={hospital} value={hospital}>
                                    {hospital}
                                </option>
                            ))}

                        </select>
                    </label>

                    {/* Branch Assignment */}
                    <label>
                        Branch assignment <em>*</em>

                        <select
                            value={form.branch}
                            onChange={e => update("branch", e.target.value)}
                            disabled={!form.hospital}
                            required
                        >
                            <option value="">
                                {form.hospital
                                    ? "Select branch assignment"
                                    : "Select hospital first"}
                            </option>

                            {branches.map(branch => (
                                <option key={branch} value={branch}>
                                    {branch}
                                </option>
                            ))}

                        </select>
                    </label>

                    {/* Consultation Types */}
                    <label>
                        Consultation types

                        <select
                            value={form.consultationType}
                            onChange={e => update("consultationType", e.target.value)}
                        >
                            <option value="">Select consultation types</option>
                            <option>In-person</option>
                            <option>Video consultation</option>
                            <option>Both</option>
                        </select>
                    </label>

                    {/* Account Status */}
                    <label>
                        Account status

                        <select
                            value={form.status}
                            onChange={e => update("status", e.target.value)}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </label>

                    {/* Biography */}
                    <label className="doctor-full-field">
                        Doctor biography

                        <textarea
                            rows="4"
                            placeholder="Write a short biography about the doctor..."
                            value={form.biography}
                            onChange={e => update("biography", e.target.value)}
                        />
                    </label>

                </div>

                {/* Firebase Note */}
                <div className="doctor-form-note">
                    Account invitation is pending Firebase integration.
                    No password is exposed.
                </div>

                {/* Form Actions */}
                <div className="doctor-form-actions">

                    <ActionButton
                        onClick={() => onNavigate("Doctor Management")}
                    >
                        Cancel
                    </ActionButton>

                    <button
                        className="doctor-submit-btn"
                        type="submit"
                    >
                        Create Doctor
                    </button>

                </div>

            </form>

        </div>
    );
}
