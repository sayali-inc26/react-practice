
import { useState } from "react";
import { Plus } from "lucide-react";

import "./ContentAdminCategoryMangement.css";

import CategoryCard from "./components/CategoryCard/CategoryCard";
import CommonTopHead from "../CommonTopHead/CommonTopHead";
import AddCategoryPopup from "./components/AddCategoryPopup/AddCategoryPopup";

export default function ContentAdminCategoyManagement() {

    const [showModal, setShowModal] = useState(false);

    const [categories, setCategories] = useState([]);

    function handleAddCategory(categoryData) {

        const newCategory = {
            id: Date.now(),
            ...categoryData
        };

        setCategories((previous) => [
            ...previous,
            newCategory
        ]);

        console.log("New Category:", newCategory);
    }

    return (
        <div className="categories-management">

            <CommonTopHead
                title="Categories"
                description="Group skincare products so shoppers can find them easily."
                buttonText="Add New Category"
                icon={Plus}
                onButtonClick={() => setShowModal(true)}
            />

            <CategoryCard categories={categories} />

            <AddCategoryPopup
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onSave={handleAddCategory}
            />

        </div>
    );
}
