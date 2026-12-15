
import { useState } from "react";
import "./CommonBannerCard.css";

export default function CommonBannerCard() {

    const [banners, setBanners] = useState([
        {
            id: "BAN001",
            title: "Summer Sun Protection Sale",
            image: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/91e35ae0-d769-4af7-b072-96ed13e3a008/banner-summer-sun.jpg",
            status: "Active",
            position: "Hero Slider",
            startDate: "1 Dec 2026",
            endDate: "15 Jan 2027",
            link: "/collections/sunscreen"
        },
        {
            id: "BAN002",
            title: "New Launch: Glow+ Dewy Serum",
            image: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/764067a9-a322-4e15-bd6f-4177fa97cab6/banner-glow-serum.jpg",
            status: "Active",
            position: "Mid Page",
            startDate: "8 Dec 2026",
            endDate: "31 Dec 2026",
            link: "/products/glow-dewy-serum"
        },
        {
            id: "BAN003",
            title: "Hydration Heroes: Kits up to 25% off",
            image: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/15c53e6b-821c-48b3-93db-00bff9ab583d/banner-hydration-kits.jpg",
            status: "Inactive",
            position: "Top Strip",
            startDate: "1 Jan 2027",
            endDate: "31 Jan 2027",
            link: "/collections/skincare-kits"
        }
    ]);

    function handleToggle(id) {

        setBanners((previousBanners) =>
            previousBanners.map((banner) =>
                banner.id === id
                    ? {
                        ...banner,
                        status: banner.status === "Active"
                            ? "Inactive"
                            : "Active"
                    }
                    : banner
            )
        );
    }

    function handleEdit(banner) {
        console.log("Edit Banner:", banner);
    }

    function handleDelete(id) {

        setBanners((previousBanners) =>
            previousBanners.filter((banner) => banner.id !== id)
        );
    }

    return (

        <div className="common-banner-section">

            <div className="common-banner-cards">

                {banners.map((banner) => (

                    <div
                        className="common-banner-card"
                        key={banner.id}
                    >

                        {/* Banner Image */}
                        <div className="common-banner-image">

                            <img
                                src={banner.image}
                                alt={banner.title}
                            />

                        </div>

                        {/* Banner Content */}
                        <div className="common-banner-content">

                            {/* Title and Status */}
                            <div className="common-banner-heading">

                                <h3>{banner.title}</h3>

                                <span className={`common-banner-status ${
                                    banner.status.toLowerCase()
                                }`}>
                                    <i></i>
                                    {banner.status}
                                </span>

                            </div>

                            {/* Banner Details */}
                            <div className="common-banner-details">

                                <div>
                                    <span>DISPLAY POSITION</span>
                                    <strong>{banner.position}</strong>
                                </div>

                                <div>
                                    <span>START DATE</span>
                                    <strong>{banner.startDate}</strong>
                                </div>

                                <div>
                                    <span>END DATE</span>
                                    <strong>{banner.endDate}</strong>
                                </div>

                            </div>

                            {/* Redirect Link */}
                            <p className="common-banner-link">
                                Links to {banner.link}
                            </p>

                            {/* Action Buttons */}
                            <div className="common-banner-actions">

                                <button
                                    className="banner-edit-btn"
                                    onClick={() => handleEdit(banner)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="banner-toggle-btn"
                                    onClick={() => handleToggle(banner.id)}
                                >
                                    {banner.status === "Active"
                                        ? "Deactivate"
                                        : "Activate"}
                                </button>

                                <button
                                    className="banner-delete-btn"
                                    onClick={() => handleDelete(banner.id)}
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
