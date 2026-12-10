
import { Routes, Route, Navigate } from "react-router-dom";
import UserHomePage from "../pages/user/UserHomePage/UserHomePage";


export default function AppRoutes() {
    return (
        <Routes>

           
            <Route path="/" element={<Navigate to="/userHome" replace />} />
            <Route path="/userHome" element={<UserHomePage/>}/>
         

            {/* <Route path="/stafflogin" element={<StaffLogin/>}></Route> */}

            {/* <Route path="/doctors/doctorDetails/:id" element={<DoctorDetails />} /> */}
            
            <Route path="*" element={<Navigate to="/home" replace />} />

        </Routes>
    );
}
