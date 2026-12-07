
import {
    collection,
    getDocs,
    onSnapshot,
    doc,
    runTransaction,
    serverTimestamp
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import { COLLECTIONS } from "../firebase/collections";
import { getNextCustomId } from "./idService";

const hospitalCollection = collection(
    db,
    COLLECTIONS.HOSPITALS
);


// ADD HOSPITAL
export async function addHospital(hospitalData) {

    const hospitalRef = doc(hospitalCollection);

    let hospitalCode;

    await runTransaction(db, async (transaction) => {

        // Generate custom hospital ID
        hospitalCode = await getNextCustomId(
            transaction,
            "hospitals",
            "HOS"
        );

        // Hospital details
        transaction.set(hospitalRef, {
            ...hospitalData,

            hospitalCode,

            logoUrl: hospitalData.logoUrl || "",

            status: "Active",

            branchesCount: 0,
            doctorsCount: 0,

            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });
    });

    // Return custom hospital ID
    return hospitalCode;
}


// GET ALL HOSPITALS
export async function getHospitals() {

    const snapshot = await getDocs(hospitalCollection);

    return snapshot.docs.map((document) => ({
        id: document.id,
        firebaseId: document.id,
        ...document.data()
    }));
}


// LISTEN TO ALL HOSPITALS
export function listenHospitals(callback, onError) {

    return onSnapshot(
        hospitalCollection,

        (snapshot) => {

            const hospitals = snapshot.docs.map((document) => ({
                id: document.id,
                firebaseId: document.id,
                ...document.data()
            }));

            callback(hospitals);
        },

        (error) => {

            console.error("Hospital fetching error:", error);

            if (onError) {
                onError(error);
            }
        }
    );
}
