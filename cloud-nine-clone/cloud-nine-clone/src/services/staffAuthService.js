
import {
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";

import {
    doc,
    getDoc
} from "firebase/firestore";

import { auth, db } from "../firebase/firebase";
import { COLLECTIONS } from "../firebase/collections";


// Get staff details from Firestore
async function getStaffDetails(user) {

    // Get Staff ID from Firebase email
    const loginId = user.email
        .split("@")[0]
        .trim()
        .toUpperCase();


    // Get staff credentials
    const credentialRef = doc(
        db,
        COLLECTIONS.LOGIN_CREDENTIALS,
        loginId
    );

    const credentialSnapshot = await getDoc(credentialRef);

    if (!credentialSnapshot.exists()) {
        throw new Error("Staff account details not found.");
    }

    const credential = credentialSnapshot.data();


    // Verify Firebase UID
    if (credential.authUid !== user.uid) {
        throw new Error("Staff account UID does not match.");
    }


    // Store profile information
    let hospitalData = null;
    let branchData = null;
    let doctorData = null;


    // Hospital Account
    if (credential.role === "hospital") {

        const snapshot = await getDoc(
            doc(db, COLLECTIONS.HOSPITALS, credential.entityId)
        );

        if (!snapshot.exists()) {
            throw new Error("Hospital information not found.");
        }

        hospitalData = {
            id: snapshot.id,
            ...snapshot.data()
        };
    }


    // Branch Account
    else if (credential.role === "branch") {

        const snapshot = await getDoc(
            doc(db, COLLECTIONS.BRANCHES, credential.entityId)
        );

        if (!snapshot.exists()) {
            throw new Error("Branch information not found.");
        }

        branchData = {
            id: snapshot.id,
            ...snapshot.data()
        };


        // Get parent hospital
        const hospitalSnapshot = await getDoc(
            doc(db, COLLECTIONS.HOSPITALS, branchData.hospitalId)
        );

        if (!hospitalSnapshot.exists()) {
            throw new Error("Hospital information not found.");
        }

        hospitalData = {
            id: hospitalSnapshot.id,
            ...hospitalSnapshot.data()
        };
    }


    // Doctor Account
    else if (credential.role === "doctor") {

        const snapshot = await getDoc(
            doc(db, COLLECTIONS.DOCTORS, credential.entityId)
        );

        if (!snapshot.exists()) {
            throw new Error("Doctor information not found.");
        }

        doctorData = {
            id: snapshot.id,
            ...snapshot.data()
        };
    }


    // Invalid Role
    else {
        throw new Error("Invalid staff role.");
    }


    // Return staff information
    return {
        user,
        credential,

        role: credential.role,

        hospitalData,
        branchData,
        doctorData,

        accountName:
            hospitalData?.name ||
            doctorData?.hospitalName ||
            "Cloudnine",

        userName:
            credential.displayName ||
            doctorData?.name ||
            "Staff",

        mustChangePassword:
            credential.mustChangePassword === true
    };
}



// Staff Login
export async function loginWithStaffId(loginId, password) {

    const id = loginId.trim().toUpperCase();

    // Convert Staff ID into Firebase email
    const email = `${id.toLowerCase()}@cloudnine.local`;

    let userCredential;

    try {

        // Firebase Authentication
        userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        // Get staff profile
        const staffData = await getStaffDetails(
            userCredential.user
        );

        return staffData;

    } catch (error) {

        // Logout if profile loading fails
        if (userCredential) {
            await signOut(auth);
        }

        console.error("Staff Login Error:", error);

        throw error;
    }
}



// Get currently logged-in staff
export async function getCurrentStaffProfile() {

    const user = auth.currentUser;

    if (!user) {
        return null;
    }

    return await getStaffDetails(user);
}
