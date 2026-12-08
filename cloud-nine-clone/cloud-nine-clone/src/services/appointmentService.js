
import {
    collection,
    doc,
    getDoc,
    onSnapshot,
    query,
    where,
    serverTimestamp,
    runTransaction
} from "firebase/firestore";

import { auth, db } from "../firebase/firebase";
import { COLLECTIONS } from "../firebase/collections";

const appointmentCollection = collection(
    db,
    COLLECTIONS.APPOINTMENTS
);


// Create appointment
export async function createAppointment(bookingData) {

    const currentUser = auth.currentUser;

    if (!currentUser) {
        throw new Error("Please verify your mobile number first.");
    }

    if (!currentUser.phoneNumber) {
        throw new Error("Verified phone number not found.");
    }

    if (!bookingData.doctorId) {
        throw new Error("Please select a doctor.");
    }

    if (!bookingData.appointmentDate || !bookingData.appointmentTime) {
        throw new Error("Please select appointment date and time.");
    }

    const doctorRef = doc(
        db,
        COLLECTIONS.DOCTORS,
        bookingData.doctorId
    );

    const appointmentRef = doc(appointmentCollection);

    await runTransaction(db, async (transaction) => {

        const doctorSnapshot = await transaction.get(doctorRef);

        if (!doctorSnapshot.exists()) {
            throw new Error("Selected doctor does not exist.");
        }

        const doctor = doctorSnapshot.data();

        if (!doctor.hospitalId || !doctor.branchId) {
            throw new Error(
                "Doctor hospital or branch information is missing."
            );
        }

        const appointmentData = {

            patientId: currentUser.uid,
            patientName: bookingData.patientName,
            patientEmail: bookingData.patientEmail || "",
            patientPhone: currentUser.phoneNumber,

            patientDob: bookingData.patientDob || "",
            patientGender: bookingData.patientGender || "",

            doctorId: doctorSnapshot.id,
            doctorName: doctor.name || "",

            hospitalId: doctor.hospitalId,
            hospitalName: doctor.hospitalName || "",

            branchId: doctor.branchId,
            branchName: doctor.branchName || "",

            appointmentDate: bookingData.appointmentDate,
            appointmentTime: bookingData.appointmentTime,

            consultationType: bookingData.consultationType || "In-Clinic",

            status: "Pending",

            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };

        transaction.set(appointmentRef, appointmentData);

    });

    return appointmentRef.id;
}


// Listen to appointments of one doctor
export function listenDoctorAppointments(doctorId, callback, onError) {

    if (!doctorId) {
        callback([]);
        return () => {};
    }

    const doctorQuery = query(
        appointmentCollection,
        where("doctorId", "==", doctorId)
    );

    return onSnapshot(
        doctorQuery,
        (snapshot) => {

            const appointments = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data()
            }));

            callback(appointments);

        },
        onError
    );
}


// Listen to all appointments of one hospital
export function listenHospitalAppointments(hospitalId, callback, onError) {

    if (!hospitalId) {
        callback([]);
        return () => {};
    }

    const hospitalQuery = query(
        appointmentCollection,
        where("hospitalId", "==", hospitalId)
    );

    return onSnapshot(
        hospitalQuery,
        (snapshot) => {

            const appointments = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data()
            }));

            callback(appointments);

        },
        onError
    );
}


// Listen to all appointments (Super Admin)
export function listenAllAppointments(callback, onError) {

    return onSnapshot(
        appointmentCollection,
        (snapshot) => {

            const appointments = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data()
            }));

            callback(appointments);

        },
        onError
    );
}


// Listen to appointments of one patient
export function listenPatientAppointments(patientId, callback, onError) {

    if (!patientId) {
        callback([]);
        return () => {};
    }

    const patientQuery = query(
        appointmentCollection,
        where("patientId", "==", patientId)
    );

    return onSnapshot(
        patientQuery,
        (snapshot) => {

            const appointments = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data()
            }));

            callback(appointments);

        },
        onError
    );
}
