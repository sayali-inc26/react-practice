
import {
    collection,
    onSnapshot,
    doc,
    updateDoc
} from "firebase/firestore";

import { db, useFirebase } from "../firebase/firebase";
import { samples } from "../pages/admin/data/sampleData";

// Subscribe to Dashboard Data
export function subscribeDashboard(setData, setError) {

    // Use Sample Data if Firebase is Not Available
    if (!useFirebase || !db) {
        setData(samples);
        return () => { };
    }

    const result = {};

    const names = [
        "hospitals",
        "doctors",
        "patients",
        "appointments",
        "activities"
    ];

    // Listen to Changes in Firestore Collections
    const unsub = names.map(name =>
        onSnapshot(
            collection(db, name),

            (snap) => {

                result[name] = snap.docs.map(d => ({
                    id: d.id,
                    ...d.data()
                }));

                // Update Dashboard After All Collections Load
                if (names.every(n => result[n] !== undefined)) {
                    setData({ ...result });
                }

            },

            (err) => setError(err.message)
        )
    );

    // Unsubscribe from All Listeners
    return () => unsub.forEach(fn => fn());
}


// Update Doctor or Hospital Approval Status
export async function updateApproval(type, id, status) {

    // Skip Update if Firebase is Not Available
    if (!useFirebase || !db) return;

    const name = type === "Doctor" ? "doctors" : "hospitals";

    await updateDoc(
        doc(db, name, id),
        {
            status,
            updatedAt: new Date()
        }
    );
}
