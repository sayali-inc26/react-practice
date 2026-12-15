
import { useState } from "react";

import "./ProductTable.css";

export default function ProductTable({
    products = [],
    onView,
    onEdit,
    onToggleStatus
}) {

    const [currentPage, setCurrentPage] = useState(1);

    const productsPerPage = 6;

    const totalPages = Math.ceil(products.length / productsPerPage);

    const startIndex = (currentPage - 1) * productsPerPage;

    const currentProducts = products.slice(
        startIndex,
        startIndex + productsPerPage
    );

    function changePage(page) {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    }

    if (products.length === 0) {
        return (
            <div className="no-products">
                No products found.
            </div>
        );
    }

    return (

        <div className="product-table-card">

            <div className="product-table-scroll">

                <table className="product-table">

                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Original Price</th>
                            <th>Discounted Price</th>
                            <th>Stock</th>
                            <th>Availability</th>
                            <th colSpan="3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {currentProducts.map((product) => {

                            const isAvailable =
                                (product.status || "").toLowerCase() === "active";

                            const stock = Number(product.stock ?? product.stockQuantity ?? 0);

                            return (

                                <tr key={product.firebaseId || product.id}>

                                    {/* Product */}
                                    <td>
                                        <div className="product-name-cell">

                                            <img
                                                src={product.imageUrl || product.image}
                                                alt={product.name}
                                            />

                                            <strong>
                                                {product.name || "Unnamed Product"}
                                            </strong>

                                        </div>
                                    </td>

                                    {/* Category */}
                                    <td>
                                        {product.category || "-"}
                                    </td>

                                    {/* Original Price */}
                                    <td>
                                        <span className="product-original-price">
                                            ₹{Number(product.originalPrice || 0).toLocaleString("en-IN")}
                                        </span>
                                    </td>

                                    {/* Discounted Price */}
                                    <td>
                                        <strong className="product-discounted-price">
                                            ₹{Number(product.discountedPrice || 0).toLocaleString("en-IN")}
                                        </strong>
                                    </td>

                                    {/* Stock */}
                                    <td>
                                        {stock}
                                    </td>

                                    {/* Availability */}
                                    <td>
                                        <span className={`product-availability ${
                                            isAvailable && stock > 0
                                                ? "available"
                                                : "unavailable"
                                        }`}>
                                            <i></i>
                                            {isAvailable && stock > 0
                                                ? "Available"
                                                : "Unavailable"}
                                        </span>
                                    </td>

                                    {/* View */}
                                    <td>
                                        <button
                                            className="product-view-btn"
                                            onClick={() => onView?.(product)}
                                        >
                                            View
                                        </button>
                                    </td>

                                    {/* Edit */}
                                    <td>
                                        <button
                                            className="product-edit-btn"
                                            onClick={() => onEdit?.(product)}
                                        >
                                            Edit
                                        </button>
                                    </td>

                                    {/* Activate / Deactivate */}
                                    <td>
                                        <button
                                            className={`product-toggle-btn ${
                                                isAvailable ? "deactivate" : "activate"
                                            }`}
                                            onClick={() => onToggleStatus?.(product)}
                                        >
                                            {isAvailable ? "Deactivate" : "Activate"}
                                        </button>
                                    </td>

                                </tr>

                            );

                        })}

                    </tbody>

                </table>

            </div>

            {/* Pagination */}
            <div className="product-pagination">

                <span>
                    Showing {startIndex + 1}–{Math.min(startIndex + productsPerPage, products.length)} of {products.length}
                </span>

                <div className="product-pagination-buttons">

                    <button
                        className="product-page-arrow"
                        disabled={currentPage === 1}
                        onClick={() => changePage(currentPage - 1)}
                    >
                        ‹
                    </button>

                    {Array.from(
                        { length: totalPages },
                        (_, index) => index + 1
                    ).map((page) => (

                        <button
                            key={page}
                            className={`product-page-number ${
                                currentPage === page ? "active" : ""
                            }`}
                            onClick={() => changePage(page)}
                        >
                            {page}
                        </button>

                    ))}

                    <button
                        className="product-page-arrow"
                        disabled={currentPage === totalPages}
                        onClick={() => changePage(currentPage + 1)}
                    >
                        ›
                    </button>

                </div>

            </div>

        </div>
    );
}
