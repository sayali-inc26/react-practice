
import {
    collection,
    onSnapshot,
    doc,
    runTransaction,
    increment,
    serverTimestamp
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import { COLLECTIONS } from "../firebase/collections";
import { getNextCustomId } from "./idService";

const branchCollection = collection(db, COLLECTIONS.BRANCHES);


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

        // Check whether hospital exists
        const hospitalSnapshot = await transaction.get(hospitalRef);

        if (!hospitalSnapshot.exists()) {
            throw new Error("Selected hospital does not exist.");
        }

        const hospital = hospitalSnapshot.data();

        // Generate custom branch ID
        branchCode = await getNextCustomId(
            transaction,
            "branches",
            "BRN"
        );

        // Save branch details
        transaction.set(branchRef, {
            ...branchData,
            branchCode: branchCode,
            hospitalName: hospital.name,
            doctorsCount: 0,
            status: branchData.status || "Active",
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });

        // Increase hospital branch count
        transaction.update(hospitalRef, {
            branchesCount: increment(1),
            updatedAt: serverTimestamp()
        });

    });

    // Return custom branch ID
    return branchCode;
}


// LISTEN TO ALL BRANCHES
export function listenBranches(callback, onError) {

    return onSnapshot(
        branchCollection,
        (snapshot) => {

            const branches = snapshot.docs.map((document) => ({
                firebaseId: document.id,
                ...document.data()
            }));

            callback(branches);

        },
        (error) => {
            console.error("Branch fetching error:", error);

            if (onError) {
                onError(error);
            }
        }
    );
}
