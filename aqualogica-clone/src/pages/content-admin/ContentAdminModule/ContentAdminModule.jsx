
// import { useState } from "react";

import ContentAdminSidebar from "../components/ContentAdminSidebar/ContentAdminSidebar";
import ContentAdminTopbar from "../components/ContentAdminTopbar/ContentAdminTopbar";

import { useEffect, useState } from "react";

import ContentAdminDashboard from "./components/ContentAdminDashboard/ContentAdminDashboard";
import ContentAdminCategoyManagement from "./components/ContentAdminCategoryMangement/ContentAdminCategoryMangement";
import ContentAdminProductManagement from "./components/ContentAdminProductMangement/ContentAdminProductMangement";
import ContentAdminBannerMangement from "./components/ContentAdminBannerMangement/ContentAdminBannerMangement";

import "./ContentAdminModule.css";

export default function ContentAdminModule() {

    const [active, setActive] = useState("Dashboard");
    // const [selectedAppointment, setSelectedAppointment] = useState(null);

    // const [collapsed, setCollapsed] = useState(false);
    // const [mobile, setMobile] = useState(false);

    // Display selected page
    function renderPage() {

        switch (active) {

            case "Dashboard":
                return (
                    <ContentAdminDashboard
                        // onNavigate={setActive}
                        // onViewAppointment={(item) => {
                        //     setSelectedAppointment(item);
                        //     setActive("My Appointments");
                        // }}
                    />
                );

            case "Category Appointments":
                return <ContentAdminCategoyManagement/>;

            case "Product Management":
                return <ContentAdminProductManagement />;

            case "Banner Management":
                return <ContentAdminBannerMangement/>;

           
            default:
                return <ContentAdminDashboard />;
        }
    }

    return (

        <div className="mainDoctorDashboard ">

            {/* Sidebar */}
            <ContentAdminSidebar
                // collapsed={collapsed}
                // active={active}
                // setActive={setActive}
                // mobile={mobile}
                // setMobile={setMobile}
            />

            {/* Main Content */}
            <main className="doctorMain">

                <ContentAdminTopbar
                    // collapsed={collapsed}
                    // setCollapsed={setCollapsed}
                    // setMobile={setMobile}
                    // active={active}
                />

                <div className="page-content">
                    {renderPage()}
                </div>

            </main>

        </div>
    );
}
