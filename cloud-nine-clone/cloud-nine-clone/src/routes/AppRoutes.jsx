
import { Routes, Route, Navigate } from "react-router-dom";

// Patient pages
import HomePage from "../pages/patient/HomePage/HomePage";
import DoctorsPage from "../pages/patient/Doctors/DoctorPage";
import HospitalsPage from "../pages/patient/Hospitals/HospitalsPage";
import DoctorDetails from "../pages/patient/DoctorDetails/DoctorDetails";
import BookAppointment from "../pages/patient/BookAppointment/BookAppointment";

// Authentication
// import Login from "../pages/auth/login/Login";
import StaffLogin from "../pages/auth/StaffLogin/StaffLogin";

// Admin
import Dashboard from "../pages/admin/Dashboard/Dashboard";

import DoctorDashboard from "../pages/doctor/DoctorDashboard/DoctorDashboard";
import HospitalDashboard from "../pages/hospital/HospitalDashboard/HospitalDashboard";

import DoctorProfile from "../pages/doctor/DoctorProfile/DoctorProfile";
export default function AppRoutes() {
    return (
        <Routes>

            {/* Default Route */}
            <Route path="/" element={<Navigate to="/stafflogin" replace />} />

            {/* Authentication */}
            {/* <Route path="/login" element={<Login />} /> */}

            <Route path="/stafflogin" element={<StaffLogin/>}></Route>

            {/* Patient Routes */}
            <Route path="/home" element={<HomePage />} />
            <Route path="/doctors" element={<DoctorsPage />} />

            <Route path="/doctors/doctorDetails/:id" element={<DoctorDetails />} />
            <Route path="/hospitals" element={<HospitalsPage />} />
            <Route path="/bookAppointment" element={<BookAppointment />} />

            {/* Admin Dashboard */}
            <Route path="/adminDashboard" element={<Dashboard />} />

            <Route path= "/doctorDashboard" element={<DoctorDashboard/>}/>

             <Route path= "/hospitalDashboard" element={<HospitalDashboard/>}/>

            {/* Invalid Route */}
            <Route path="*" element={<Navigate to="/home" replace />} />

            <Route path="/doctors/dotorProfile/:id" element={<DoctorProfile/>}></Route>
        </Routes>
    );
}
