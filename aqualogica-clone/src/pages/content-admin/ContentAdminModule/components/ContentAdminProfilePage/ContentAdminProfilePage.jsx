
import {
    Package,
    Shapes,
    Boxes,
    Images
} from "lucide-react";

import "./ContentAdminProfilePage.css";

export default function ContentAdminProfilePage({ onNavigate }) {

    const workspace = [
        {
            title: "Products",
            description: "Add, edit and deactivate products",
            icon: Package,
            page: "Product Management"
        },
        {
            title: "Categories",
            description: "Organise the catalogue",
            icon: Shapes,
            page: "Category Management"
        },
        {
            title: "Inventory",
            description: "Keep stock quantities current",
            icon: Boxes,
            page: "Inventory Management"
        },
        {
            title: "Homepage Banners",
            description: "Run homepage promotions",
            icon: Images,
            page: "Banner Management"
        }
    ];

    return (
        <div className="content-admin-profile">

            {/* Page Heading */}
            <div className="profile-page-heading">
                <h1>My Profile</h1>
                <p>Your account details and what you can manage.</p>
            </div>

            {/* Profile and Workspace */}
            <div className="profile-main-content">

                {/* Profile Details */}
                <div className="profile-details-card">

                    <div className="profile-user-info">

                        <div className="profile-avatar">
                            SY
                        </div>

                        <div className="profile-user-text">
                            <h2>Sayali yelgandharwar</h2>

                            <span className="profile-role">
                                <i></i>
                                Content Admin
                            </span>
                        </div>

                    </div>

                    <div className="profile-information">

                        <div className="profile-info-item">
                            <label>EMAIL</label>
                            <p>sayali.yelgandharwar@aqualogica.example</p>
                        </div>

                        <div className="profile-info-item">
                            <label>PHONE</label>
                            <p>+91 98765 43210</p>
                        </div>

                        <div className="profile-info-item">
                            <label>MEMBER SINCE</label>
                            <p>17 Mar 2025</p>
                        </div>

                    </div>

                </div>

                {/* Workspace */}
                <div className="profile-workspace-card">

                    <div className="workspace-heading">
                        <h3>Your workspace</h3>
                        <p>A Content Admin manages these four areas.</p>
                    </div>

                    <div className="workspace-grid">

                        {workspace.map((item, index) => {

                            const Icon = item.icon;

                            return (
                                <div
                                    className="workspace-item"
                                    key={index}
                                    onClick={() => onNavigate?.(item.page)}
                                >

                                    <div className="workspace-icon">
                                        <Icon size={22} />
                                    </div>

                                    <div className="workspace-text">
                                        <h4>{item.title}</h4>
                                        <p>{item.description}</p>
                                    </div>

                                </div>
                            );

                        })}

                    </div>

                </div>

            </div>

        </div>
    );
}
