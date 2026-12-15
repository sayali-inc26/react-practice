
import { useState } from "react";
import { Plus } from "lucide-react";

import "./ContentAdminBannerMangement.css";

import CommonTopHead from "../CommonTopHead/CommonTopHead";
import CommonBannerCard from "./components/CommonBannerCard/CommonBannerCard";
import AddBannerPopup from "./components/AddBannerPopup/AddBannerPopup";

export default function ContentAdminBannerManagement() {

    const [showModal, setShowModal] = useState(false);

    const [banners, setBanners] = useState([]);

    function handleAddBanner(bannerData) {

        setBanners((previous) => [
            ...previous,
            bannerData
        ]);

        console.log("New Banner:", bannerData);
    }

    return (

        <div className="banner-management">

            <CommonTopHead
                title="Banner Management"
                description="Manage promotional banners displayed across your store."
                buttonText="Add New Banner"
                icon={Plus}
                onButtonClick={() => setShowModal(true)}
            />

            <CommonBannerCard banners={banners} />

            <AddBannerPopup
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onSave={handleAddBanner}
            />

        </div>
    );
}
