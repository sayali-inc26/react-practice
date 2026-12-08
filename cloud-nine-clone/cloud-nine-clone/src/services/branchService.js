
import {
    collection,
    onSnapshot,
    doc,
    query,
    where,
    runTransaction,
    increment,
    serverTimestamp
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import { COLLECTIONS } from "../firebase/collections";
import { getNextCustomId } from "./idService";

const branchCollection = collection(
    db,
    COLLECTIONS.BRANCHES
);


// ADD BRANCH
export async function addBranch(branchData) {

    const hospitalRef = doc(
        db,
        COLLECTIONS.HOSPITALS,
        branchData.hospitalId
    );

    const branchRef = doc(branchCollection);

    let branchCode;

    await runTransaction(db, async (transaction) => {

        const hospitalSnapshot = await transaction.get(hospitalRef);

        if (!hospitalSnapshot.exists()) {
            throw new Error("Hospital does not exist.");
        }

        const hospital = hospitalSnapshot.data();

        // Generate custom branch ID
        branchCode = await getNextCustomId(
            transaction,
            "branches",
            "BRN"
        );

        // Save branch
        transaction.set(branchRef, {
            ...branchData,
            branchCode,
            hospitalName: hospital.name,
            doctorsCount: 0,
            status: branchData.status || "Active",
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });

        // Update hospital count
        transaction.update(hospitalRef, {
            branchesCount: increment(1),
            updatedAt: serverTimestamp()
        });

    });

    return branchCode;
}


// LISTEN TO ALL BRANCHES
// Use this for Super Admin
export function listenBranches(callback, onError) {

    return onSnapshot(
        branchCollection,

        (snapshot) => {

            const branches = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data()
            }));

            callback(branches);
        },

        onError
    );
}


// LISTEN TO ONE HOSPITAL'S BRANCHES
export function listenBranchesByHospital(hospitalId, callback, onError) {

    if (!hospitalId) {
        callback([]);
        return () => {};
    }

    const hospitalBranchesQuery = query(
        branchCollection,
        where("hospitalId", "==", hospitalId)
    );

    return onSnapshot(
        hospitalBranchesQuery,

        (snapshot) => {

            const branches = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data()
            }));

            callback(branches);
        },

        (error) => {

            console.error("Hospital branches error:", error);

            if (onError) {
                onError(error);
            }

        }
    );
}
