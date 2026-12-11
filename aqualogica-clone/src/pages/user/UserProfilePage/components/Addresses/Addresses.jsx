
import "./Addresses.css";
import { Plus, Pencil, Trash2, X } from "lucide-react";

export default function Addresses({
    addresses,
    showAddressForm,
    editingAddress,
    formData,
    handleAddAddress,
    handleEditAddress,
    handleDeleteAddress,
    handleInputChange,
    handleSaveAddress,
    setShowAddressForm
}) {

    return (
        <div className="profile-addresses">

            <h2>Addresses</h2>

            {/* Saved Addresses */}

            <div className="profile-address-list">

                {addresses.map((address, index) => (

                    <div className="profile-address-card" key={address.id}>

                        <h2>{index === 0 ? "Default" : "Address"}</h2>

                        <p>{address.name}</p>

                        {address.company && (
                            <p>{address.company}</p>
                        )}

                        <p>{address.address}</p>

                        <p>
                            {address.city}, {address.pincode} {address.state}
                        </p>

                        <p>{address.country}</p>

                        <p>Phone: {address.phone}</p>

                        {/* Edit and Delete Buttons */}

                        <div className="profile-address-actions">

                            <button
                                className="profile-edit-btn"
                                onClick={() => handleEditAddress(address)}
                            >
                                <Pencil size={16} />
                                Edit
                            </button>

                            <button
                                className="profile-delete-btn"
                                onClick={() => handleDeleteAddress(address.id)}
                            >
                                <Trash2 size={16} />
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

            </div>

            {/* Add New Address Button */}

            {!showAddressForm && (

                <button
                    className="profile-add-address-btn"
                    onClick={handleAddAddress}
                >
                    <Plus size={18} />
                    Add a new address
                </button>

            )}

            {/* Add / Edit Address Form */}

            {showAddressForm && (

                <div className="profile-address-form">

                    <div className="profile-form-heading">

                        <h2>
                            {editingAddress
                                ? "Edit address"
                                : "Add a new address"}
                        </h2>

                        <button
                            type="button"
                            onClick={() => setShowAddressForm(false)}
                        >
                            <X size={22} />
                        </button>

                    </div>

                    <form onSubmit={handleSaveAddress}>

                        <div className="profile-form-grid">

                            <input
                                type="text"
                                name="name"
                                placeholder="Full name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />

                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone number"
                                value={formData.phone}
                                onChange={handleInputChange}
                                required
                            />

                            <input
                                type="text"
                                name="company"
                                placeholder="Company"
                                value={formData.company}
                                onChange={handleInputChange}
                            />

                            <input
                                type="text"
                                name="address"
                                placeholder="Address"
                                value={formData.address}
                                onChange={handleInputChange}
                                required
                            />

                            <input
                                type="text"
                                name="city"
                                placeholder="City"
                                value={formData.city}
                                onChange={handleInputChange}
                                required
                            />

                            <input
                                type="text"
                                name="state"
                                placeholder="State"
                                value={formData.state}
                                onChange={handleInputChange}
                                required
                            />

                            <input
                                type="text"
                                name="pincode"
                                placeholder="PIN code"
                                value={formData.pincode}
                                onChange={handleInputChange}
                                required
                            />

                            <input
                                type="text"
                                name="country"
                                placeholder="Country"
                                value={formData.country}
                                onChange={handleInputChange}
                                required
                            />

                        </div>

                        <div className="profile-form-buttons">

                            <button
                                type="submit"
                                className="profile-save-address-btn"
                            >
                                {editingAddress
                                    ? "Update Address"
                                    : "Save Address"}
                            </button>

                            <button
                                type="button"
                                className="profile-cancel-address-btn"
                                onClick={() => setShowAddressForm(false)}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            )}

        </div>
    );
}
