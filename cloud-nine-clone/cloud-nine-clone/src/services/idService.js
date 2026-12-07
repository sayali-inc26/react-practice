
import { doc } from "firebase/firestore";
import { db } from "../firebase/firebase";

// Generates the next sequential ID
export async function getNextCustomId(
    transaction,
    collectionName,
    prefix
) {
    const counterRef = doc(db, "counters", collectionName);

    const counterSnapshot = await transaction.get(counterRef);

    const lastNumber = counterSnapshot.exists()
        ? counterSnapshot.data().lastNumber
        : 0;

    const nextNumber = lastNumber + 1;

    transaction.set(counterRef, {
        lastNumber: nextNumber
    });

    return `${prefix}${String(nextNumber).padStart(3, "0")}`;
}
