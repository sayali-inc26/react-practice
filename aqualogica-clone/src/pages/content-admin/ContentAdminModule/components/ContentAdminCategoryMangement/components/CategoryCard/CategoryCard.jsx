
import "./CategoryCard.css";

export default function CategoryCard() {

    const categories = [
        {
            id: 1,
            name: "Face Wash",
            image: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/ffc67b42-2ec2-4fe0-9e81-b51f88de8075/cat-face-wash.jpg",
            description: "Gentle smoothie cleansers that wash away dirt without drying the skin.",
            products: 3,
            status: "Active"
        },
        {
            id: 2,
            name: "Sunscreen",
            image: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/0b883b54-d705-4877-8c32-867903739bd0/cat-sunscreen.jpg",
            description: "Lightweight dewy sunscreens with SPF 50 and no white cast.",
            products: 3,
            status: "Active"
        },
        {
            id: 3,
            name: "Moisturizer",
            image: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/d93a70fb-1b6d-430b-8f16-be91184598a8/cat-moisturizer.jpg",
            description: "Water-light gels and jello moisturizers for all-day hydration.",
            products: 2,
            status: "Active"
        },
        {
            id: 4,
            name: "Serum",
            image: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/394396b8-1c42-4466-ad73-1da4b522ea03/cat-serum.jpg",
            description: "Targeted face serums for glow, hydration and even skin tone.",
            products: 2,
            status: "Active"
        },
        {
            id: 5,
            name: "Body Lotion",
            image: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/85e97932-56e6-485d-a4c4-2878a48076e2/cat-kits.jpg",
            description: "Lightweight body lotions for soft and hydrated skin.",
            products: 2,
            status: "Inactive"
        },
        {
            id: 6,
            name: "Lip Care",
            image: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/5b8f5f61-ed5c-4909-af60-945007dfd504/cat-body-care.jpg",
            description: "Nourishing lip care products for soft and smooth lips.",
            products: 2,
            status: "Active"
        }
    ];

    function handleEdit(category) {
        console.log("Edit Category:", category);
    }

    function handleToggle(category) {
        console.log("Toggle Category:", category);
    }

    function handleDelete(category) {
        console.log("Delete Category:", category);
    }

    return (

        <div className="common-category-section">

            <div className="common-category-cards">

                {categories.map((category) => (

                    <div
                        className="common-category-card"
                        key={category.id}
                    >

                        {/* Category Image */}
                        <div className="common-category-image">

                            <img
                                src={category.image}
                                alt={category.name}
                            />

                        </div>

                        {/* Category Content */}
                        <div className="common-category-content">

                            {/* Name and Status */}
                            <div className="common-category-heading">

                                <h3>{category.name}</h3>

                                <span className={`common-category-status ${
                                    category.status.toLowerCase()
                                }`}>
                                    <i></i>
                                    {category.status}
                                </span>

                            </div>

                            {/* Description */}
                            <p className="common-category-description">
                                {category.description}
                            </p>

                            {/* Product Count */}
                            <strong className="common-category-count">
                                {category.products} products
                            </strong>

                            {/* Actions */}
                            <div className="common-category-actions">

                                <button
                                    className="category-edit-btn"
                                    onClick={() => handleEdit(category)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="category-toggle-btn"
                                    onClick={() => handleToggle(category)}
                                >
                                    {category.status === "Active"
                                        ? "Deactivate"
                                        : "Activate"}
                                </button>

                                <button
                                    className="category-delete-btn"
                                    onClick={() => handleDelete(category)}
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}
