
import { useState, useEffect } from "react";

import { ArrowLeft, Upload } from "lucide-react";

import {
    listenHospitals
} from "../../../services/hospitalService";

import {
    listenBranches
} from "../../../services/branchService";

import {
    addDoctor
} from "../../../services/doctorService";

import {
    uploadHospitalLogo
} from "../../../services/cloudinaryService";

import {
    PageHeader,
    ActionButton
} from "../../../pages/admin/components/Common/Common";

import "./AddDoctor.css";


export default function AddDoctor({ onNavigate }) {

    // Hospitals and branches
    const [hospitals, setHospitals] = useState([]);
    const [branches, setBranches] = useState([]);

    // Loading states
    const [loading, setLoading] = useState(false);
    const [dataLoading, setDataLoading] = useState(true);

    // Profile image
    const [profileImage, setProfileImage] = useState(null);

    // Doctor form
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
        hospitalId: "",
        branchId: "",
        consultationType: "",
        biography: "",
        status: "Active"
    });


    // Get Firestore document ID
    function getDocumentId(item) {
        return item.id || item.firebaseId || item.docId || "";
    }


    // Only branches belonging to selected hospital
    const filteredBranches = branches.filter(
        branch =>
            String(branch.hospitalId) === String(form.hospitalId)
    );


    // Update form fields
    function update(name, value) {

        setForm(old => ({
            ...old,
            [name]: value,

            // Reset branch when hospital changes
            ...(name === "hospitalId"
                ? { branchId: "" }
                : {})
        }));

    }


    // Load hospitals and branches
    useEffect(() => {

        let hospitalsLoaded = false;
        let branchesLoaded = false;

        function checkLoading() {

            if (hospitalsLoaded && branchesLoaded) {
                setDataLoading(false);
            }

        }


        // Listen to hospitals
        const unsubscribeHospitals = listenHospitals(

            (data) => {

                setHospitals(data);

                hospitalsLoaded = true;

                checkLoading();

            },

            (error) => {

                console.error("Hospital loading error:", error);

                hospitalsLoaded = true;

                checkLoading();

            }

        );


        // Listen to branches
        const unsubscribeBranches = listenBranches(

            (data) => {

                setBranches(data);

                branchesLoaded = true;

                checkLoading();

            },

            (error) => {

                console.error("Branch loading error:", error);

                branchesLoaded = true;

                checkLoading();

            }

        );


        // Cleanup listeners
        return () => {

            unsubscribeHospitals();
            unsubscribeBranches();

        };

    }, []);


    // Handle profile image
    function handleImage(e) {

        const file = e.target.files[0];

        if (file) {
            setProfileImage(file);
        }

    }


    // Submit doctor form
    async function submit(e) {

        e.preventDefault();

        try {

            setLoading(true);


            // Validate hospital
            if (!form.hospitalId) {
                throw new Error("Please select a hospital.");
            }


            // Validate branch
            if (!form.branchId) {
                throw new Error("Please select a branch.");
            }


            // Find selected hospital
            const selectedHospital = hospitals.find(
                hospital =>
                    getDocumentId(hospital) === form.hospitalId
            );

            if (!selectedHospital) {
                throw new Error("Selected hospital was not found.");
            }


            // Find selected branch
            const selectedBranch = filteredBranches.find(
                branch =>
                    getDocumentId(branch) === form.branchId
            );

            if (!selectedBranch) {
                throw new Error(
                    "Selected branch does not belong to this hospital."
                );
            }


            // Upload profile image
            let profileImageUrl = "";

            if (profileImage) {

                profileImageUrl = await uploadHospitalLogo(
                    profileImage
                );

            }


            // Prepare doctor information
            const doctorData = {

                ...form,

                hospitalId: form.hospitalId,
                branchId: form.branchId,

                hospitalName: selectedHospital.name,
                branchName: selectedBranch.name,

                profileImageUrl

            };


            // Save doctor in Firestore
            const doctorCode = await addDoctor(doctorData);

            console.log("Doctor ID:", doctorCode);


            alert("Doctor added successfully!");


            // Navigate to Doctor Management
            onNavigate?.("Doctor Management");


        } catch (error) {

            console.error("Error adding doctor:", error);

            alert(error.message || "Failed to add doctor.");

        } finally {

            setLoading(false);

        }

    }


    return (

        <div className="add-doctor-page">


            {/* Page Header */}

            <PageHeader
                title="Add Doctor"
                description="Create an account and complete its administrative details."
            >

                <ActionButton
                    onClick={() => onNavigate?.("Doctor Management")}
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


                    {/* Date of Birth */}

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


                    {/* Hospital Selection */}

                    <label>
                        Associated hospital <em>*</em>

                        <select
                            value={form.hospitalId}
                            onChange={e => update("hospitalId", e.target.value)}
                            required
                            disabled={dataLoading}
                        >

                            <option value="">

                                {dataLoading
                                    ? "Loading hospitals..."
                                    : hospitals.length === 0
                                        ? "No hospitals available"
                                        : "Select associated hospital"}

                            </option>


                            {hospitals.map(hospital => (

                                <option
                                    key={getDocumentId(hospital)}
                                    value={getDocumentId(hospital)}
                                >
                                    {hospital.name}
                                </option>

                            ))}

                        </select>

                    </label>


                    {/* Branch Selection */}

                    <label>
                        Branch assignment <em>*</em>

                        <select
                            value={form.branchId}
                            onChange={e => update("branchId", e.target.value)}
                            disabled={
                                !form.hospitalId ||
                                dataLoading ||
                                filteredBranches.length === 0
                            }
                            required
                        >

                            <option value="">

                                {!form.hospitalId
                                    ? "Select hospital first"
                                    : filteredBranches.length === 0
                                        ? "No branches available"
                                        : "Select branch assignment"}

                            </option>


                            {filteredBranches.map(branch => (

                                <option
                                    key={getDocumentId(branch)}
                                    value={getDocumentId(branch)}
                                >

                                    {branch.name} ({branch.branchCode})

                                </option>

                            ))}

                        </select>

                    </label>


                    {/* Consultation Type */}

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


                {/* Form Note */}

                <div className="doctor-form-note">

                    Doctor profile will be saved in the hospital and branch records.
                    Login credentials will be generated separately by Admin.

                </div>


                {/* Form Actions */}

                <div className="doctor-form-actions">

                    <ActionButton
                        onClick={() => onNavigate?.("Doctor Management")}
                    >
                        Cancel
                    </ActionButton>


                    <button
                        className="doctor-submit-btn"
                        type="submit"
                        disabled={
                            loading ||
                            dataLoading ||
                            hospitals.length === 0
                        }
                    >

                        {loading ? "Saving..." : "Create Doctor"}

                    </button>

                </div>


            </form>

        </div>

    );

}
