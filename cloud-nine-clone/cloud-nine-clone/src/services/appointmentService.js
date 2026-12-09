import {
    collection,
    doc,
    query,
    where,
    onSnapshot,
    runTransaction,
    serverTimestamp,
    updateDoc
} from "firebase/firestore";

import { db, auth } from "../firebase/firebase";
import { COLLECTIONS } from "../firebase/collections";

const appointmentCollection = collection(
    db,
    "appointments"
);


// Create Appointment
export async function createAppointment(bookingData) {

    const patient = auth.currentUser;

    if (!patient) {
        throw new Error("Please verify your phone number first.");
    }

    if (
        !bookingData.doctorId ||
        !bookingData.appointmentDate ||
        !bookingData.appointmentTime
    ) {
        throw new Error("Please select doctor, date and time.");
    }

    // Create a unique ID for doctor + date + time
    const slotId = `${bookingData.doctorId}_${bookingData.appointmentDate}_${bookingData.appointmentTime}`
        .replace(/[^a-zA-Z0-9_-]/g, "_");

    const appointmentRef = doc(
        db,
        "appointments",
        slotId
    );

    const doctorRef = doc(
        db,
        COLLECTIONS.DOCTORS,
        bookingData.doctorId
    );

    await runTransaction(db, async (transaction) => {

        const doctorSnapshot = await transaction.get(doctorRef);

        if (!doctorSnapshot.exists()) {
            throw new Error("Doctor not found.");
        }

        const existingAppointment = await transaction.get(appointmentRef);

        if (existingAppointment.exists()) {

            const status = existingAppointment.data().status;

            if (!["Cancelled", "Rejected"].includes(status)) {
                throw new Error(
                    "This slot is already booked. Please select another slot."
                );
            }

        }

        const doctor = doctorSnapshot.data();

        transaction.set(appointmentRef, {

            patientId: patient.uid,
            patientName: bookingData.patientName,
            patientEmail: bookingData.patientEmail,
            patientDob: bookingData.patientDob,
            patientGender: bookingData.patientGender,
            patientPhone: bookingData.patientPhone || patient.phoneNumber || "",

            doctorId: bookingData.doctorId,
            doctorName: doctor.name,
            doctorCode: doctor.doctorCode,

            hospitalId: doctor.hospitalId,
            hospitalName: doctor.hospitalName,

            branchId: doctor.branchId,
            branchName: doctor.branchName,

            appointmentDate: bookingData.appointmentDate,
            appointmentTime: bookingData.appointmentTime,

            consultationType: bookingData.consultationType || "In-Clinic",

            status: "Pending",

            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()

        });

    });

    return appointmentRef.id;
}


export function listenDoctorAppointments(doctorId, callback, onError) {

    if (!doctorId) {
        console.error("Doctor ID is missing.");
        return () => {};
    }

    const appointmentQuery = query(
        collection(db, "appointments"),
        where("doctorId", "==", doctorId)
    );

    const unsubscribe = onSnapshot(
        appointmentQuery,
        (snapshot) => {

            const appointments = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data()
            }));

            callback(appointments);
        },
        (error) => {
            console.error("Error loading doctor appointments:", error);

            if (onError) {
                onError(error);
            }
        }
    );

    return unsubscribe;
}


// Listen to one hospital's appointments
export function listenHospitalAppointments(hospitalId, callback, onError) {

    if (!hospitalId) {
        callback([]);
        return () => {};
    }

    const q = query(
        appointmentCollection,
        where("hospitalId", "==", hospitalId)
    );

    return onSnapshot(q, (snapshot) => {

        const appointments = snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data()
        }));

        callback(appointments);

    }, onError);
}


// Listen to patient's appointments
export function listenPatientAppointments(patientId, callback, onError) {

    if (!patientId) {
        callback([]);
        return () => {};
    }

    const q = query(
        appointmentCollection,
        where("patientId", "==", patientId)
    );

    return onSnapshot(q, (snapshot) => {

        const appointments = snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data()
        }));

        callback(appointments);

    }, onError);
}


// Listen to booked slots for one doctor and date
export function listenBookedSlots(
    doctorId,
    appointmentDate,
    callback,
    onError
) {

    if (!doctorId || !appointmentDate) {
        callback([]);
        return () => {};
    }

    const q = query(
        appointmentCollection,
        where("doctorId", "==", doctorId),
        where("appointmentDate", "==", appointmentDate)
    );

    return onSnapshot(q, (snapshot) => {

        const bookedSlots = snapshot.docs
            .filter((document) => {

                const status = document.data().status;

                return !["Cancelled", "Rejected"].includes(status);

            })
            .map((document) => document.data().appointmentTime);

        callback(bookedSlots);

    }, onError);
}


// import {
//     collection,
//     onSnapshot
// } from "firebase/firestore";

// import { db } from "../firebase/firebase";

export function listenAllAppointments(callback, onError) {

    const appointmentRef = collection(db, "appointments");

    const unsubscribe = onSnapshot(
        appointmentRef,
        (snapshot) => {

            const appointments = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data()
            }));

            callback(appointments);
        },
        (error) => {
            console.error("Error loading all appointments:", error);

            if (onError) {
                onError(error);
            }
        }
    );

    return unsubscribe;
}

export async function updateAppointment(appointmentId, updatedData) {

    try {

        if (!appointmentId) {
            throw new Error("Appointment ID is missing.");
        }

        const appointmentRef = doc(db, "appointments", appointmentId);

        await updateDoc(appointmentRef, {
            ...updatedData,
            updatedAt: serverTimestamp()
        });

        return true;

    } catch (error) {

        console.error("Error updating appointment:", error);
        throw error;

    }
}