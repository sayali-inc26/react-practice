
import { useState, useEffect } from "react";

import { X, ImagePlus } from "lucide-react";

import "./AddBannerPopup.css";

export default function AddBannerPopup({ isOpen, onClose, onSave }) {

    const [title, setTitle] = useState("");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [link, setLink] = useState("");
    const [position, setPosition] = useState("Hero Slider");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [status, setStatus] = useState("Active");

    // Reset form when popup closes
    useEffect(() => {

        if (!isOpen) {
            setTitle("");
            setImage(null);
            setPreview("");
            setLink("");
            setPosition("Hero Slider");
            setStartDate("");
            setEndDate("");
            setStatus("Active");
        }

    }, [isOpen]);

    // Image Upload
    function handleImageChange(e) {

        const selectedImage = e.target.files[0];

        if (selectedImage) {
            setImage(selectedImage);
            setPreview(URL.createObjectURL(selectedImage));
        }
    }

    // Save Banner
    function handleSubmit(e) {

        e.preventDefault();

        if (startDate && endDate && endDate < startDate) {
            alert("End date cannot be before start date.");
            return;
        }

        const bannerData = {
            id: Date.now(),
            title,
            image,
            link,
            position,
            startDate,
            endDate,
            status
        };

        onSave(bannerData);
        onClose();
    }

    if (!isOpen) {
        return null;
    }

    return (

        <div className="banner-modal-overlay">

            <div className="banner-modal">

                {/* Header */}
                <div className="banner-modal-header">

                    <h2>Add New Banner</h2>

                    <button
                        type="button"
                        className="banner-modal-close"
                        onClick={onClose}
                    >
                        <X size={21} />
                    </button>

                </div>

                <form onSubmit={handleSubmit}>

                    {/* Banner Title */}
                    <div className="banner-form-group">

                        <label>Banner Title</label>

                        <input
                            type="text"
                            placeholder="e.g. Monsoon Skincare Sale"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                    </div>

                    {/* Banner Image */}
                    <div className="banner-form-group">

                        <label>Banner Image</label>

                        <label className="banner-upload-box">

                            {preview ? (

                                <img
                                    src={preview}
                                    alt="Banner Preview"
                                    className="banner-upload-preview"
                                />

                            ) : (

                                <>
                                    <ImagePlus size={27} />

                                    <span>Upload banner image</span>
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

                    {/* Link and Position */}
                    <div className="banner-form-row">

                        <div className="banner-form-group">

                            <label>Banner Link or Redirect URL</label>

                            <input
                                type="text"
                                placeholder="/collections/sunscreen"
                                value={link}
                                onChange={(e) => setLink(e.target.value)}
                                required
                            />

                            <small>
                                Where shoppers go when they click the banner.
                            </small>

                        </div>

                        <div className="banner-form-group">

                            <label>Display Position</label>

                            <select
                                value={position}
                                onChange={(e) => setPosition(e.target.value)}
                            >
                                <option value="Hero Slider">Hero Slider</option>
                                <option value="Mid Page">Mid Page</option>
                                <option value="Top Strip">Top Strip</option>
                                <option value="Bottom Banner">Bottom Banner</option>
                            </select>

                        </div>

                    </div>

                    {/* Dates */}
                    <div className="banner-form-row">

                        <div className="banner-form-group">

                            <label>Start Date</label>

                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                required
                            />

                        </div>

                        <div className="banner-form-group">

                            <label>End Date</label>

                            <input
                                type="date"
                                value={endDate}
                                min={startDate || undefined}
                                onChange={(e) => setEndDate(e.target.value)}
                                required
                            />

                        </div>

                    </div>

                    {/* Status */}
                    <div className="banner-form-group">

                        <label>Banner Status</label>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>

                    </div>

                    {/* Live Preview */}
                    <div className="banner-form-group">

                        <label>Preview</label>

                        <div className="banner-live-preview">

                            {preview && (
                                <img
                                    src={preview}
                                    alt="Banner live preview"
                                />
                            )}

                            <div className="banner-preview-content">

                                <span>{position}</span>

                                <h2>
                                    {title || "Your banner title"}
                                </h2>

                                <button type="button">
                                    Shop now
                                </button>

                            </div>

                            {!preview && (
                                <p className="banner-preview-placeholder">
                                    Upload an image to see the preview.
                                </p>
                            )}

                        </div>

                    </div>

                    {/* Footer */}
                    <div className="banner-modal-footer">

                        <button
                            type="button"
                            className="banner-cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="banner-save-btn"
                        >
                            Save Banner
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}
