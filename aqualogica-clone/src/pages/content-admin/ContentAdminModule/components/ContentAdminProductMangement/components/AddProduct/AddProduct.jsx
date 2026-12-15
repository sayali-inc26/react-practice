
import { useState } from "react";
import { ImagePlus } from "lucide-react";

import "./AddProduct.css";

export default function AddProduct({ onSave, onCancel }) {

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        category: "",
        originalPrice: "",
        discountedPrice: "",
        ingredients: "",
        benefits: ""
    });

    const [mainImage, setMainImage] = useState(null);
    const [mainPreview, setMainPreview] = useState("");

    const [additionalImages, setAdditionalImages] = useState([]);

    // Handle input changes
    function handleChange(e) {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    // Calculate discount
    const originalPrice = Number(formData.originalPrice);
    const discountedPrice = Number(formData.discountedPrice);

    const discount = originalPrice > 0 && discountedPrice >= 0
        ? Math.max(
            0,
            Math.round(
                ((originalPrice - discountedPrice) / originalPrice) * 100
            )
        )
        : 0;

    // Main image upload
    function handleMainImage(e) {

        const file = e.target.files[0];

        if (file) {
            setMainImage(file);
            setMainPreview(URL.createObjectURL(file));
        }
    }

    // Additional image upload
    function handleAdditionalImages(e) {

        const files = Array.from(e.target.files);

        const newImages = files.map((file) => ({
            file,
            preview: URL.createObjectURL(file)
        }));

        setAdditionalImages((previous) => [
            ...previous,
            ...newImages
        ]);

        e.target.value = "";
    }

    // Remove additional image
    function removeAdditionalImage(index) {

        setAdditionalImages((previous) =>
            previous.filter((_, i) => i !== index)
        );
    }

    // Save product
    function handleSubmit(e) {

        e.preventDefault();

        if (!mainImage) {
            alert("Please upload a main product image.");
            return;
        }

        if (discountedPrice > originalPrice) {
            alert("Discounted price cannot be greater than original price.");
            return;
        }

        const productData = {
            ...formData,
            originalPrice: Number(formData.originalPrice),
            discountedPrice: Number(formData.discountedPrice),
            discount,
            mainImage,
            additionalImages: additionalImages.map((item) => item.file),
            benefits: formData.benefits
                .split("\n")
                .filter((item) => item.trim() !== "")
        };

        if (onSave) {
            onSave(productData);
        }
    }

    return (

        <div className="add-product-page">

            {/* Page Heading */}
            <div className="add-product-heading">

                <h1>Add New Product</h1>

                <p>
                    Fill in the details below, then save.
                </p>

            </div>

            <form
                className="add-product-form"
                onSubmit={handleSubmit}
            >

                {/* BASIC INFORMATION */}
                <section className="product-form-section">

                    <div className="product-section-info">

                        <h3>Basic Information</h3>

                        <p>
                            The name and description shoppers will see.
                        </p>

                    </div>

                    <div className="product-section-fields">

                        <div className="product-form-group">

                            <label>Product Name</label>

                            <input
                                type="text"
                                name="name"
                                placeholder="e.g. Glow+ Smoothie Face Wash"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="product-form-group">

                            <label>Product Description</label>

                            <textarea
                                name="description"
                                placeholder="Describe what the product does and who it is for."
                                value={formData.description}
                                onChange={handleChange}
                                rows="4"
                                required
                            />

                        </div>

                        <div className="product-form-group">

                            <label>Category</label>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Choose a category
                                </option>

                                <option value="Face Wash">Face Wash</option>
                                <option value="Sunscreen">Sunscreen</option>
                                <option value="Moisturizer">Moisturizer</option>
                                <option value="Serum">Serum</option>
                                <option value="Skincare Kits">Skincare Kits</option>

                            </select>

                        </div>

                    </div>

                </section>

                <div className="product-form-divider"></div>


                {/* PRODUCT IMAGES */}
                <section className="product-form-section">

                    <div className="product-section-info">

                        <h3>Product Images</h3>

                        <p>
                            One main image, plus any extra pictures
                            for the product gallery.
                        </p>

                    </div>

                    <div className="product-section-fields">

                        <div className="product-image-upload-row">

                            {/* Main Image */}
                            <div className="product-form-group">

                                <label>Main Product Image</label>

                                <label className="product-upload-box">

                                    {mainPreview ? (

                                        <img
                                            src={mainPreview}
                                            alt="Main product"
                                        />

                                    ) : (

                                        <>
                                            <ImagePlus size={27} />
                                            <span>Upload main image</span>
                                        </>

                                    )}

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleMainImage}
                                        hidden
                                    />

                                </label>

                            </div>

                            {/* Additional Images */}
                            <div className="product-form-group">

                                <label>Additional Product Images</label>

                                <div className="product-additional-images">

                                    <label className="product-upload-box">

                                        <ImagePlus size={27} />

                                        <span>Upload more images</span>

                                        <input
                                            type="file"
                                            accept="image/*"
                                            multiple
                                            onChange={handleAdditionalImages}
                                            hidden
                                        />

                                    </label>

                                    {additionalImages.map((image, index) => (

                                        <div
                                            className="product-extra-image"
                                            key={index}
                                        >

                                            <img
                                                src={image.preview}
                                                alt={`Product ${index + 1}`}
                                            />

                                            <button
                                                type="button"
                                                onClick={() => removeAdditionalImage(index)}
                                            >
                                                ×
                                            </button>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                <div className="product-form-divider"></div>


                {/* PRICING DETAILS */}
                <section className="product-form-section">

                    <div className="product-section-info">

                        <h3>Pricing Details</h3>

                        <p>
                            The discount is worked out for you.
                        </p>

                    </div>

                    <div className="product-section-fields">

                        <div className="product-form-row">

                            <div className="product-form-group">

                                <label>Original Price (₹)</label>

                                <input
                                    type="number"
                                    name="originalPrice"
                                    placeholder="399"
                                    min="0"
                                    value={formData.originalPrice}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="product-form-group">

                                <label>Discounted Price (₹)</label>

                                <input
                                    type="number"
                                    name="discountedPrice"
                                    placeholder="339"
                                    min="0"
                                    value={formData.discountedPrice}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                        </div>

                        <div className="product-discount">

                            <span>Discount</span>

                            <strong>{discount}% off</strong>

                        </div>

                    </div>

                </section>

                <div className="product-form-divider"></div>


                {/* PRODUCT INFORMATION */}
                <section className="product-form-section">

                    <div className="product-section-info">

                        <h3>Product Information</h3>

                        <p>
                            Shown on the product page in the store.
                        </p>

                    </div>

                    <div className="product-section-fields">

                        <div className="product-form-group">

                            <label>Ingredients</label>

                            <textarea
                                name="ingredients"
                                placeholder="Papaya Extract, Vitamin C, Glycerin..."
                                rows="3"
                                value={formData.ingredients}
                                onChange={handleChange}
                            />

                            <small>
                                Separate ingredients with commas.
                            </small>

                        </div>

                        <div className="product-form-group">

                            <label>Product Benefits</label>

                            <textarea
                                name="benefits"
                                placeholder={"Brightens dull skin\nKeeps skin soft"}
                                rows="3"
                                value={formData.benefits}
                                onChange={handleChange}
                            />

                            <small>
                                Write one benefit per line.
                            </small>

                        </div>

                    </div>

                </section>

                {/* FORM FOOTER */}
                <div className="product-form-footer">

                    <button
                        type="button"
                        className="product-cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="product-save-btn"
                    >
                        Save Product
                    </button>

                </div>

            </form>

        </div>
    );
}
