
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./DoctorPagination.css";

export default function DoctorPagination({
    page,
    totalPages,
    totalItems,
    itemsPerPage,
    onPageChange
}) {
    const start = totalItems === 0 ? 0 : (page - 1) * itemsPerPage + 1;
    const end = Math.min(page * itemsPerPage, totalItems);

    return (
        <div className="doctor-pagination">

            <p>
                Showing {start}–{end} of {totalItems}
            </p>

            <div className="pagination-controls">

                <button
                    disabled={page === 1}
                    onClick={() => onPageChange(page - 1)}
                >
                    <ChevronLeft size={18} />
                </button>

                <span>
                    Page {totalPages === 0 ? 0 : page} of {totalPages}
                </span>

                <button
                    disabled={page >= totalPages || totalPages === 0}
                    onClick={() => onPageChange(page + 1)}
                >
                    <ChevronRight size={18} />
                </button>

            </div>

        </div>
    );
}
