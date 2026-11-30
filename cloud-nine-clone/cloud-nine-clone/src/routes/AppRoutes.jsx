import { Routes, Route, Navigate } from "react-router-dom"

import HomePage from "../pages/patient/HomePage/HomePage"
import DoctorsPage from "../pages/patient/Doctors/DoctorPage"
import HospitalsPage from "../pages/patient/Hospitals/HospitalsPage"
import DoctorDetails from "../pages/patient/DoctorDetails/DoctorDetails"
import BookAppointment from "../pages/patient/BookAppointment/BookAppointment"
import Login from "../pages/auth/login/Login"

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login/>}></Route>
            <Route path="/home" element={<HomePage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/doctors/doctorDetails/:id" element={<DoctorDetails />} />
            <Route path="/hospitals" element={<HospitalsPage />} />
            <Route path="/bookAppointment" element={<BookAppointment/>}></Route>

            <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
    )
}