
import "./UserProfilePage.css";
import { useState } from "react";

import {
    LayoutDashboard,
    Package,
    MapPin,
    Phone,
    Wallet,
    MessageCircle,
    LogOut,
    Smartphone,
    ChevronRight,
    Pencil,
    Trash2,
    Plus,
    X,
    UserRound
} from "lucide-react";

import Dashboard from "./components/Dashboard/Dashboard";
import Addresses from "./components/Addresses/Addresses";
import OrderHistory from "./components/OrderHistory/OrderHistory";

import OfferMarquee from "../../../components/OfferMarquee/OfferMarquee";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";

export default function UserProfilePage() {

    const [activeTab, setActiveTab] = useState("Dashboard");

    const [addresses, setAddresses] = useState([
        {
            id: 1,
            name: "Your Name",
            company: "",
            address: "Your Street Address",
            city: "Pune",
            state: "Maharashtra",
            pincode: "411001",
            country: "India",
            phone: "0000000000"
        }
    ]);

    const [showAddressForm, setShowAddressForm] = useState(false);
    const [editingAddress, setEditingAddress] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        company: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
        phone: ""
    });

    const menuItems = [
        { name: "Dashboard", icon: LayoutDashboard },
        { name: "Order history", icon: Package },
        { name: "Addresses", icon: MapPin },
        // { name: "Contact Us", icon: Phone },
        // { name: "Aquacash", icon: Wallet },
        // { name: "Chat with us", icon: MessageCircle }
    ];

    const orders = [
        {
            id: "#711005218665",
            items: 5,
            date: "Sep 23, 2026",
            status: "Delivered",
            products: [
                "Glow Dewy Sunscreen",
                "Refresh+ Body Mist",
                "Hydrating Moisturizer"
            ]
        },
        {
            id: "#711005218666",
            items: 2,
            date: "Oct 12, 2026",
            status: "Delivered",
            products: [
                "Tinted Sun Serum",
                "Face Wash"
            ]
        }
    ];

    // Open address form
    const handleAddAddress = () => {
        setEditingAddress(null);

        setFormData({
            name: "",
            company: "",
            address: "",
            city: "",
            state: "",
            pincode: "",
            country: "India",
            phone: ""
        });

        setShowAddressForm(true);
    };

    // Edit address
    const handleEditAddress = (address) => {
        setEditingAddress(address.id);

        setFormData({
            name: address.name,
            company: address.company,
            address: address.address,
            city: address.city,
            state: address.state,
            pincode: address.pincode,
            country: address.country,
            phone: address.phone
        });

        setShowAddressForm(true);
    };

    // Input changes
    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Save address
    const handleSaveAddress = (e) => {
        e.preventDefault();

        if (editingAddress) {
            setAddresses(
                addresses.map((address) =>
                    address.id === editingAddress
                        ? { ...formData, id: editingAddress }
                        : address
                )
            );
        } else {
            setAddresses([
                ...addresses,
                {
                    ...formData,
                    id: Date.now()
                }
            ]);
        }

        setShowAddressForm(false);
        setEditingAddress(null);
    };

    // Delete address
    const handleDeleteAddress = (id) => {
        if (window.confirm("Are you sure you want to delete this address?")) {
            setAddresses(addresses.filter((address) => address.id !== id));
        }
    };
    return (

        <div className="user-profile-page">

            <OfferMarquee />

            <Navbar />

            <div className="profile-main-container">

                {/* Sidebar */}

                <aside className="profile-sidebar">

                    <div className="profile-app-banner">

                        <Smartphone size={35} />

                        <div>
                            <h4>Get the App</h4>
                            <p>To track your order status smoothly</p>
                        </div>

                        <button>Get App</button>

                    </div>

                    <div className="profile-sidebar-menu">

                        {menuItems.map((item) => {

                            const Icon = item.icon;

                            return (
                                <button
                                    key={item.name}
                                    className={
                                        activeTab === item.name
                                            ? "profile-menu-item active"
                                            : "profile-menu-item"
                                    }
                                    onClick={() => {
                                        setActiveTab(item.name);
                                        setShowAddressForm(false);
                                    }}
                                >
                                    <Icon size={19} />
                                    <span>{item.name}</span>
                                </button>
                            );
                        })}

                        <button
                            className="profile-menu-item"
                            onClick={() => alert("Logout functionality will be connected to Firebase Auth.")}
                        >
                            <LogOut size={19} />
                            <span>Log out</span>
                        </button>

                    </div>

                </aside>

                {/* Dynamic content */}

                <main className="profile-content">

                    {activeTab === "Dashboard" && (
                        <Dashboard
                            setActiveTab={setActiveTab}
                        />
                    )}

                    {activeTab === "Order history" && (
                        <OrderHistory
                            orders={orders}
                            selectedOrder={selectedOrder}
                            setSelectedOrder={setSelectedOrder}
                        />
                    )}

                    {activeTab === "Addresses" && (
                        <Addresses
                            addresses={addresses}
                            showAddressForm={showAddressForm}
                            editingAddress={editingAddress}
                            formData={formData}
                            handleAddAddress={handleAddAddress}
                            handleEditAddress={handleEditAddress}
                            handleDeleteAddress={handleDeleteAddress}
                            handleInputChange={handleInputChange}
                            handleSaveAddress={handleSaveAddress}
                            setShowAddressForm={setShowAddressForm}
                        />
                    )}

                    {!["Dashboard", "Order history", "Addresses"].includes(activeTab) && (
                        <div className="profile-other-section">
                            <h2>{activeTab}</h2>

                            {activeTab === "Contact Us" && (
                                <p>Need assistance? Contact our customer support team.</p>
                            )}

                            {activeTab === "Aquacash" && (
                                <p>Your Aquacash balance and rewards will appear here.</p>
                            )}

                            {activeTab === "Chat with us" && (
                                <p>Connect with our support team for assistance.</p>
                            )}
                        </div>
                    )}

                </main>


            </div>

            <Footer />

        </div>
    );
}
