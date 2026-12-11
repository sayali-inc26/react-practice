
import { Routes, Route, Navigate } from "react-router-dom";
import UserHomePage from "../pages/user/UserHomePage/UserHomePage";
import UserProfilePage from "../pages/user/UserProfilePage/UserProfilePage";

export default function AppRoutes() {
    return (
        <Routes>

           
            <Route path="/" element={<Navigate to="/userHome" replace />} />
            <Route path="/userHome" element={<UserHomePage/>}/>
            <Route path="/userProfile" element={<UserProfilePage/>}/>
         

            {/* <Route path="/stafflogin" element={<StaffLogin/>}></Route> */}

            {/* <Route path="/doctors/doctorDetails/:id" element={<DoctorDetails />} /> */}
            
            <Route path="*" element={<Navigate to="/home" replace />} />

        </Routes>
    );
}
