import "./SupportAdminDashboard.css"


import {
    Package,
    Shapes,
    CircleCheck,
    TriangleAlert
} from "lucide-react";

import StatCards from "../../../../content-admin/ContentAdminModule/components/ContentAdminDashboard/components/StatCards/StatCards";

export default function SupportAdminDashboard({ onNavigate }) {

    return (
        <div className="content-admin-dashboard">

            <div className="greeting-sec">
                <h6>MONDAY, DECEMBER 19</h6>
                <h3>Good morning, Sayali</h3>
                <p>Here’s what’s happening across your customer support workspace today.</p>
            </div>

    
            {/* Statistics */}
            <section className="stats">

                <StatCards
                    icon={Package}
                    value={12}
                    label="Total Products"
                    tone="blue"
                />

                <StatCards
                    icon={Shapes}
                    value={6}
                    label="Total Categories"
                    tone="teal"
                />

                <StatCards
                    icon={CircleCheck}
                    value={11}
                    label="Pendin"
                    tone="yellow"
                />

                <StatCards
                    icon={TriangleAlert}
                    value={5}
                    label="Active Branches"
                    tone="red"
                />

            </section>


            {/* <button onClick={() => onNavigate("Product Management")}>
                Manage Products
            </button> */}

        </div>
    );
}