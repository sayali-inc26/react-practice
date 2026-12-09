
import {
    collection,
    onSnapshot,
    doc,
    runTransaction,
    increment,
    serverTimestamp,
    query,
    where
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import { COLLECTIONS } from "../firebase/collections";
import { getNextCustomId } from "./idService";


const doctorCollection = collection(
    db,
    COLLECTIONS.DOCTORS
);


// Add Doctor
export async function addDoctor(doctorData) {

    const hospitalRef = doc(
        db,
        COLLECTIONS.HOSPITALS,
        doctorData.hospitalId
    );

    const branchRef = doc(
        db,
        COLLECTIONS.BRANCHES,
        doctorData.branchId
    );

    const doctorRef = doc(doctorCollection);

    let doctorCode;

    await runTransaction(db, async (transaction) => {

        // Get Hospital
        const hospitalSnapshot = await transaction.get(hospitalRef);

        if (!hospitalSnapshot.exists()) {
            throw new Error("Hospital does not exist.");
        }

        // Get Branch
        const branchSnapshot = await transaction.get(branchRef);

        if (!branchSnapshot.exists()) {
            throw new Error("Branch does not exist.");
        }

        const hospital = hospitalSnapshot.data();
        const branch = branchSnapshot.data();

        // Check whether Branch belongs to Hospital
        if (branch.hospitalId !== doctorData.hospitalId) {
            throw new Error(
                "Selected branch does not belong to this hospital."
            );
        }

        // Generate Doctor Custom ID
        doctorCode = await getNextCustomId(
            transaction,
            "doctors",
            "DOC"
        );

        // Save Doctor
        transaction.set(doctorRef, {

            ...doctorData,

            doctorCode,

            hospitalName: hospital.name,
            branchName: branch.name,

            experience: Number(doctorData.experience),
            fee: Number(doctorData.fee),

            status: doctorData.status || "Active",

            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()

        });

        // Update Hospital Doctor Count
        transaction.update(hospitalRef, {
            doctorsCount: increment(1),
            updatedAt: serverTimestamp()
        });

        // Update Branch Doctor Count
        transaction.update(branchRef, {
            doctorsCount: increment(1),
            updatedAt: serverTimestamp()
        });

    });

    return doctorCode;
}


// Listen to All Doctors
export function listenDoctors(callback, onError) {

    return onSnapshot(
        doctorCollection,

        (snapshot) => {

            const doctors = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data()
            }));

            // Send doctors to the component
            callback(doctors);

        },

        (error) => {

            console.error("Doctor fetching error:", error);

            if (onError) {
                onError(error);
            }

        }
    );
}


// Listen to Doctors of One Hospital
export function listenDoctorsByHospital(
    hospitalId,
    callback,
    onError
) {

    if (!hospitalId) {
        callback([]);
        return () => {};
    }

    const doctorsQuery = query(
        doctorCollection,
        where("hospitalId", "==", hospitalId)
    );

    return onSnapshot(
        doctorsQuery,

        (snapshot) => {

            const doctors = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data()
            }));

            callback(doctors);

        },

        (error) => {

            console.error("Hospital doctors error:", error);

            if (onError) {
                onError(error);
            }

        }
    );
}
