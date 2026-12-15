
// import ProductTable from "../ProductTable/ProductTable";

// import { Plus } from "lucide-react";

// import "./ContentAdminProductManagement.css"

// import CommonTopHead from "../CommonTopHead/CommonTopHead";

// export default function ContentAdminProductManagement() {
// const products = [
//     {
//         id: "PROD001",
//         name: "Glow+ Smoothie Face Wash",
//         imageUrl: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/c1885f18-40fd-4d92-944a-5efb23b747f7/glow-face-wash.jpg",
//         category: "Face Wash",
//         originalPrice: 299,
//         discountedPrice: 254,
//         stock: 140,
//         status: "Active"
//     },
//     {
//         id: "PROD002",
//         name: "Hydrate+ Face Wash",
//         imageUrl: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/2b26ac2f-4016-4360-954d-d07b1241df69/hydrate-face-wash.jpg",
//         category: "Face Wash",
//         originalPrice: 299,
//         discountedPrice: 269,
//         stock: 86,
//         status: "Active"
//     },
//     {
//         id: "PROD003",
//         name: "Clear+ Smoothie Face Wash",
//         imageUrl: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/841fc18e-6d89-4b89-bd91-137e6b1597fd/clear-face-wash.jpg",
//         category: "Face Wash",
//         originalPrice: 299,
//         discountedPrice: 254,
//         stock: 12,
//         status: "Active"
//     },
//     {
//         id: "PROD004",
//         name: "Glow+ Dewy Sunscreen SPF 50",
//         imageUrl: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/88fc8369-a83d-49d1-950a-10a3cf76e485/glow-sunscreen.jpg",
//         category: "Sunscreen",
//         originalPrice: 449,
//         discountedPrice: 382,
//         stock: 210,
//         status: "Active"
//     },
//     {
//         id: "PROD005",
//         name: "Radiance+ Dewy Sunscreen SPF 50",
//         imageUrl: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/1d615551-c812-4726-8b1a-71e897806043/radiance-sunscreen.jpg",
//         category: "Sunscreen",
//         originalPrice: 449,
//         discountedPrice: 399,
//         stock: 18,
//         status: "Active"
//     },
//     {
//         id: "PROD006",
//         name: "Detan+ Dewy Sunscreen SPF 50",
//         imageUrl: "https://id-preview--3699dc26-8b38-4223-b665-bfff5ea236e1.lovable.app/__l5e/assets-v1/bc648a54-eae6-435c-8222-527c202f560a/detan-sunscreen.jpg",
//         category: "Sunscreen",
//         originalPrice: 449,
//         discountedPrice: 382,
//         stock: 0,
//         status: "Inactive"
//     }
// ];


//     return (
//         <div className="product-management">

//             <CommonTopHead
//                 title="Producs"
//                 description="Search, filter and manage every skincare product in the store.."
//                 buttonText="Add New Product"
//                 icon={Plus}
//                 onButtonClick={() => console.log("Add Product")}
//             />


//             <ProductTable
//                 products={products}
//                 onView={(product) => console.log("View:", product)}
//                 onEdit={(product) => console.log("Edit:", product)}
//                 onToggleStatus={(product) => console.log("Toggle:", product)}
//             />

//         </div>
//     );
// }



import { useState } from "react";

import CommonTopHead from "../CommonTopHead/CommonTopHead";
import AddProduct from "./components/AddProduct/AddProduct";
import ProductTable from "../ProductTable/ProductTable";

import { Plus } from "lucide-react";

import "./ContentAdminProductManagement.css";

export default function ContentAdminProductManagement() {

    const [showAddProduct, setShowAddProduct] = useState(false);

    const [products, setProducts] = useState([]);

    function handleSaveProduct(productData) {

        setProducts((previous) => [
            ...previous,
            {
                ...productData,
                id: `PROD${String(previous.length + 1).padStart(3, "0")}`,
                status: "Active"
            }
        ]);

        setShowAddProduct(false);
    }

    return (

        <div className="product-management">

            {showAddProduct ? (

                <AddProduct
                    onSave={handleSaveProduct}
                    onCancel={() => setShowAddProduct(false)}
                />

            ) : (

                <>

                    <CommonTopHead
                        title="Products"
                        description="Manage your skincare products and pricing."
                        buttonText="Add New Product"
                        icon={Plus}
                        onButtonClick={() => setShowAddProduct(true)}
                    />

                    <ProductTable products={products} />

                </>

            )}

        </div>
    );
}
