
import { useState, useEffect } from "react";
import { X, ImagePlus } from "lucide-react";

import "./AddCategoryPopup.css";

export default function AddCategoryPopup({ isOpen, onClose, onSave }) {

    const [categoryName, setCategoryName] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [status, setStatus] = useState("Active");

    const [preview, setPreview] = useState("");

    useEffect(() => {
        if (!isOpen) {
            setCategoryName("");
            setDescription("");
            setImage(null);
            setPreview("");
            setStatus("Active");
        }
    }, [isOpen]);

    function handleImageChange(e) {

        const selectedImage = e.target.files[0];

        if (selectedImage) {
            setImage(selectedImage);
            setPreview(URL.createObjectURL(selectedImage));
        }
    }

    function handleSubmit(e) {

        e.preventDefault();

        const categoryData = {
            name: categoryName,
            description: description,
            image: image,
            status: status
        };

        onSave(categoryData);
        onClose();
    }

    if (!isOpen) {
        return null;
    }

    return (

        <div className="category-modal-overlay">

            <div className="category-modal">

                {/* Modal Header */}
                <div className="category-modal-header">

                    <h2>Add New Category</h2>

                    <button
                        type="button"
                        className="category-modal-close"
                        onClick={onClose}
                    >
                        <X size={21} />
                    </button>

                </div>

                {/* Modal Form */}
                <form onSubmit={handleSubmit}>

                    {/* Category Name */}
                    <div className="category-form-group">

                        <label>Category Name</label>

                        <input
                            type="text"
                            placeholder="e.g. Lip Care"
                            value={categoryName}
                            onChange={(e) => setCategoryName(e.target.value)}
                            required
                        />

                    </div>

                    {/* Description */}
                    <div className="category-form-group">

                        <label>Category Description</label>

                        <textarea
                            placeholder="A short line about what belongs in this category."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            required
                        />

                    </div>

                    {/* Image Upload */}
                    <div className="category-form-group">

                        <label>Category Image</label>

                        <label className="category-upload-box">

                            {preview ? (
                                <img
                                    src={preview}
                                    alt="Category preview"
                                    className="category-image-preview"
                                />
                            ) : (
                                <>
                                    <ImagePlus size={23} />

                                    <span>
                                        Upload category<br /> image
                                    </span>
                                </>
                            )}

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                hidden
                            />

                        </label>

                    </div>

                    {/* Category Status */}
                    <div className="category-form-group">

                        <label>Category Status</label>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>

                    </div>

                    {/* Footer Buttons */}
                    <div className="category-modal-footer">

                        <button
                            type="button"
                            className="category-cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="category-save-btn"
                        >
                            Save Category
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}
