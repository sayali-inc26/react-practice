
import {
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";

import {
    collection,
    doc,
    getDoc,
    getDocs,
    query,
    where,
    limit
} from "firebase/firestore";

import { auth, db } from "../firebase/firebase";
import { COLLECTIONS } from "../firebase/collections";


// Login using Staff ID and Password
export async function loginWithStaffId(loginId, password) {

    const id = loginId.trim().toUpperCase();

    // Convert Staff ID into an internal Firebase email
    const authEmail = `${id.toLowerCase()}@cloudnine.local`;

    let userCredential;

    try {

        // Firebase Authentication
        userCredential = await signInWithEmailAndPassword(
            auth,
            authEmail,
            password
        );

        const user = userCredential.user;

      const credentialsRef = doc(
    db,
    COLLECTIONS.LOGIN_CREDENTIALS,
    id
);

const credentialsSnapshot = await getDoc(credentialsRef);

if (!credentialsSnapshot.exists()) {
    throw new Error("Staff account details not found.");
}

const credential = credentialsSnapshot.data();

        // Check whether the ID matches the account type
        const prefix = id.substring(0, 3);

        const expectedRoles = {
            HOS: "hospital",
            BRN: "branch",
            DOC: "doctor"
        };

        if (expectedRoles[prefix] !== credential.role) {
            throw new Error("Invalid staff account.");
        }

        let hospitalData = null;
        let branchData = null;
        let doctorData = null;

        // Hospital Account
        if (credential.role === "hospital") {

            const hospitalRef = doc(
                db,
                COLLECTIONS.HOSPITALS,
                credential.entityId
            );

            const hospitalSnapshot = await getDoc(hospitalRef);

            if (!hospitalSnapshot.exists()) {
                throw new Error("Hospital information not found.");
            }

            hospitalData = {
                id: hospitalSnapshot.id,
                ...hospitalSnapshot.data()
            };
        }

        // Branch Account
        else if (credential.role === "branch") {

            const branchRef = doc(
                db,
                COLLECTIONS.BRANCHES,
                credential.entityId
            );

            const branchSnapshot = await getDoc(branchRef);

            if (!branchSnapshot.exists()) {
                throw new Error("Branch information not found.");
            }

            branchData = {
                id: branchSnapshot.id,
                ...branchSnapshot.data()
            };

            const hospitalRef = doc(
                db,
                COLLECTIONS.HOSPITALS,
                branchData.hospitalId
            );

            const hospitalSnapshot = await getDoc(hospitalRef);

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

            const doctorRef = doc(
                db,
                COLLECTIONS.DOCTORS,
                credential.entityId
            );

            const doctorSnapshot = await getDoc(doctorRef);

            if (!doctorSnapshot.exists()) {
                throw new Error("Doctor information not found.");
            }

            doctorData = {
                id: doctorSnapshot.id,
                ...doctorSnapshot.data()
            };
        }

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

    } catch (error) {

        // Sign out if authentication succeeded but profile loading failed
        if (userCredential) {
            await signOut(auth);
        }

        console.error("Staff login error:", error);

        throw error;
    }
}


// Fetch currently logged-in staff information
export async function getCurrentStaffProfile() {

    const user = auth.currentUser;

    if (!user) {
        return null;
    }

    const credentialsQuery = query(
        collection(db, COLLECTIONS.LOGIN_CREDENTIALS),
        where("authUid", "==", user.uid),
        limit(1)
    );

    const credentialsSnapshot = await getDocs(credentialsQuery);

    if (credentialsSnapshot.empty) {
        throw new Error("Staff account details not found.");
    }

    const credential = credentialsSnapshot.docs[0].data();

    // Reuse the login function's profile-fetching logic
    // without signing in again.
    return getStaffProfile(credential);
}


// Fetch hospital, branch or doctor information
async function getStaffProfile(credential) {

    let hospitalData = null;
    let branchData = null;
    let doctorData = null;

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

    } else if (credential.role === "branch") {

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

    } else if (credential.role === "doctor") {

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

    return {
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
