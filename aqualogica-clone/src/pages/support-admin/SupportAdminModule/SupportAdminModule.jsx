
import { useState } from "react";

import SupportAdminSidebar from "../components/SupportAdminSidebar/SupportAdminSidebar";
import SupportAdminTopbar from "../components/SupportAdminTopbar/SupportAdminTopbar";

import SupportAdminDashboard from "./components/SupportAdminDashboard/SupportAdminDashboard";
import SupportAdminProfilePage from "./components/SupportAdminProfilePage/SupportAdminProfilePage";
import SupportAdminCustomerQueries from "./components/SupportAdminCustomerQueries/SupportAdminCustomerQueries";
import SupportAdminOrderSupport from "./components/SupportAdminOrderSupport/SupportAdminOrderSupport";
import SupportAdminCancellationRequest from "./components/SupportAdminCancellationRequest/SupportAdminCancellationRequest";
import SupportAdminCustomerInformation from "./components/SupportAdminCustomerInformation/SupportAdminCustomerInformation";

import "./SupportAdminModule.css";

export default function SupportAdminModule() {

    const [active, setActive] = useState("Dashboard");

    function renderPage() {

        switch (active) {

            case "Dashboard":
                return <SupportAdminDashboard onNavigate={setActive} />;

            case "Customer Queries":
                return <SupportAdminCustomerQueries onNavigate={setActive}/>

            case "Order Support":
                return <SupportAdminOrderSupport onNavigate={setActive}/>

            case "Cancellation Request":
                return <SupportAdminCancellationRequest onNavigate={setActive}/>

            case "Customer Information":
                return <SupportAdminCustomerInformation onNavigate={setActive}/>

            case "My Profile":
                return <SupportAdminProfilePage onNavigate={setActive} />;

            default:
                return <SupportAdminDashboard />;
        }
    }

    return (

        <div className="mainContentAdminDashboard">

            {/* Sidebar */}
            <SupportAdminSidebar
                active={active}
                setActive={setActive}
            />

            {/* Main Content */}
            <main className="contentAdminMain">

                <SupportAdminTopbar />

                <div className="page-content">
                    {renderPage()}
                </div>

            </main>

        </div>
    );
}
