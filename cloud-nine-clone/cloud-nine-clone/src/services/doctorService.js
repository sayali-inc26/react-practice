
import {
    collection,
    onSnapshot,
    doc,
    getDoc,
    runTransaction,
    increment,
    serverTimestamp
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import { COLLECTIONS } from "../firebase/collections";
import { getNextCustomId } from "./idService";

const doctorCollection = collection(db, COLLECTIONS.DOCTORS);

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

        // Check hospital and branch
        const hospitalSnapshot = await transaction.get(hospitalRef);
        const branchSnapshot = await transaction.get(branchRef);

        if (!hospitalSnapshot.exists()) {
            throw new Error("Hospital does not exist.");
        }

        if (!branchSnapshot.exists()) {
            throw new Error("Branch does not exist.");
        }

        const hospital = hospitalSnapshot.data();
        const branch = branchSnapshot.data();

        if (branch.hospitalId !== doctorData.hospitalId) {
            throw new Error("Branch does not belong to this hospital.");
        }

        // Generate meaningful doctor ID
        const doctorCode = await getNextCustomId(
            transaction,
            "doctors",
            "DOC"
        );

        // Save doctor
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

        // Update counts
        transaction.update(hospitalRef, {
            doctorsCount: increment(1),
            updatedAt: serverTimestamp()
        });

        transaction.update(branchRef, {
            doctorsCount: increment(1),
            updatedAt: serverTimestamp()
        });
    }); 

    return doctorCode;
}

export function listenDoctors(callback, onError) {
    return onSnapshot(
        doctorCollection,
        (snapshot) => {
            callback(
                snapshot.docs.map((document) => ({
                    firebaseId: document.id,
                    ...document.data()
                }))
            );
        },
        (error) => {
            console.error("Doctor fetching error:", error);
            if (onError) onError(error);
        }
    );
}
