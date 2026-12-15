
import { useState } from "react";

import ContentAdminSidebar from "../components/ContentAdminSidebar/ContentAdminSidebar";
import ContentAdminTopbar from "../components/ContentAdminTopbar/ContentAdminTopbar";

import ContentAdminDashboard from "./components/ContentAdminDashboard/ContentAdminDashboard";
import ContentAdminCategoryManagement from "./components/ContentAdminCategoryMangement/ContentAdminCategoryMangement";
import ContentAdminProductManagement from "./components/ContentAdminProductMangement/ContentAdminProductMangement";
import ContentAdminBannerManagement from "./components/ContentAdminBannerMangement/ContentAdminBannerMangement";
import ContentAdminProfilePage from "./components/ContentAdminProfilePage/ContentAdminProfilePage";

import "./ContentAdminModule.css";

export default function ContentAdminModule() {

    const [active, setActive] = useState("Dashboard");

    // Display selected page
    function renderPage() {

        switch (active) {

            case "Dashboard":
                return <ContentAdminDashboard onNavigate={setActive} />;

            case "Category Management":
                return <ContentAdminCategoryManagement />;

            case "Product Management":
                return <ContentAdminProductManagement />;

            case "Banner Management":
                return <ContentAdminBannerManagement />;

            case "My Profile":
                return <ContentAdminProfilePage onNavigate={setActive} />;

            default:
                return <ContentAdminDashboard />;
        }
    }

    return (

        <div className="mainContentAdminDashboard">

            {/* Sidebar */}
            <ContentAdminSidebar
                active={active}
                setActive={setActive}
            />

            {/* Main Content */}
            <main className="contentAdminMain">

                <ContentAdminTopbar />

                <div className="page-content">
                    {renderPage()}
                </div>

            </main>

        </div>
    );
}
