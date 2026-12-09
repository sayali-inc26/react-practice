
import {
    collection,
    doc,
    query,
    where,
    onSnapshot,
    runTransaction,
    serverTimestamp
} from "firebase/firestore";

import { db, auth } from "../firebase/firebase";
import { COLLECTIONS } from "../firebase/collections";


// Create appointment under the selected doctor's document
export async function createAppointment(bookingData) {

    const patient = auth.currentUser;

    if (!patient) {
        throw new Error("Please verify your phone number first.");
    }

    const doctorRef = doc(
        db,
        COLLECTIONS.DOCTORS,
        bookingData.doctorId
    );

    const appointmentCollection = collection(
        db,
        COLLECTIONS.DOCTORS,
        bookingData.doctorId,
        "appointments"
    );

    const appointmentRef = doc(appointmentCollection);

    await runTransaction(db, async (transaction) => {

        // Get selected doctor
        const doctorSnapshot = await transaction.get(doctorRef);

        if (!doctorSnapshot.exists()) {
            throw new Error("Doctor not found.");
        }

        const doctor = doctorSnapshot.data();

        // Check if this doctor already has this slot booked
        const slotQuery = query(
            appointmentCollection,
            where("appointmentDate", "==", bookingData.appointmentDate),
            where("appointmentTime", "==", bookingData.appointmentTime)
        );

        const existingAppointments = await transaction.get(slotQuery);

        const slotAlreadyBooked = existingAppointments.docs.some(
            (appointment) => {

                const status = appointment.data().status;

                return !["Cancelled", "Rejected"].includes(status);

            }
        );

        if (slotAlreadyBooked) {
            throw new Error(
                "This slot is already booked. Please select another slot."
            );
        }

        // Save appointment under selected doctor
        transaction.set(appointmentRef, {

            patientId: patient.uid,
            patientName: bookingData.patientName,
            patientEmail: bookingData.patientEmail,
            patientDob: bookingData.patientDob,
            patientGender: bookingData.patientGender,
            patientPhone: patient.phoneNumber,

            doctorId: bookingData.doctorId,
            doctorName: doctor.name,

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


// Listen to appointments of one doctor only
export function listenDoctorAppointments(
    doctorId,
    callback,
    onError
) {

    if (!doctorId) {
        callback([]);
        return () => {};
    }

    const appointmentsRef = collection(
        db,
        COLLECTIONS.DOCTORS,
        doctorId,
        "appointments"
    );

    return onSnapshot(
        appointmentsRef,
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


// Listen to booked slots of one doctor on one date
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

    const appointmentsRef = collection(
        db,
        COLLECTIONS.DOCTORS,
        doctorId,
        "appointments"
    );

    const bookedSlotsQuery = query(
        appointmentsRef,
        where("appointmentDate", "==", appointmentDate)
    );

    return onSnapshot(
        bookedSlotsQuery,
        (snapshot) => {

            const bookedSlots = snapshot.docs
                .filter((document) => {

                    const status = document.data().status;

                    return !["Cancelled", "Rejected"].includes(status);

                })
                .map((document) => document.data().appointmentTime);

            callback(bookedSlots);

        },
        onError
    );

}
