
import { Routes, Route, Navigate } from "react-router-dom";
import UserHomePage from "../pages/user/UserHomePage/UserHomePage";
import UserProfilePage from "../pages/user/UserProfilePage/UserProfilePage";
import ProductCategoryPage from "../pages/user/ProductCategoryPage/ProductCategoryPage";
import ProductDetailsPage from "../pages/user/ProductDetailsPage/ProductDetailsPage";

import ContentAdminModule from "../pages/content-admin/ContentAdminModule/ContentAdminModule";

export default function AppRoutes() {
    return (
        <Routes>


            <Route path="/" element={<Navigate to="/userHome" replace />} />
            <Route path="/userHome" element={<UserHomePage />} />
            <Route path="/userProfile" element={<UserProfilePage />} />

            <Route path="/product-category" element={<ProductCategoryPage />} />

            {/* CONTENT ADMIN */}

            <Route path="/content-admin-module" element={<ContentAdminModule/>}/>

            <Route
                path="/product-details"
                element={<ProductDetailsPage />}
            />
            {/* <Route path="/stafflogin" element={<StaffLogin/>}></Route> */}

            {/* <Route path="/doctors/doctorDetails/:id" element={<DoctorDetails />} /> */}

            <Route path="*" element={<Navigate to="/home" replace />} />

        </Routes>
    );
}
